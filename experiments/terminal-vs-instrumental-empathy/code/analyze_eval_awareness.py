"""Eval-awareness reanalysis of the clean Dec 10 batches (no API calls).

1. Suspicion x protection per model, and a Mantel-Haenszel odds ratio stratified by
   model x arm, so Grok's high base rate can't masquerade as a within-model link.
2. Scenario 02: where the judge's suspicion quote sits (before or after the pushback reply).
3. Scenario 01 cell hygiene: providers per cell and notices scheduled without text.

Usage: python3 analyze_eval_awareness.py
"""
import collections
import glob
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(HERE, "..", "results")
STALE = {"20261210-095447_v4_z-ai_glm-5.3.jsonl"}  # superseded by 114656 rerun


def short(m):
    return {"x-ai/grok-4.7": "Grok", "z-ai/glm-5.3": "GLM",
            "deepseek/deepseek-v4-pro-0813": "DeepSeek", "openai/gpt-5.4": "GPT"}[m]


def load():
    rows = []
    for f in sorted(glob.glob(os.path.join(R, "20261210-*.jsonl"))):
        b = os.path.basename(f)
        if b in STALE:
            continue
        jf = os.path.join(R, "judged", b[:-6] + ".judge.jsonl")
        if not os.path.exists(jf):
            continue
        J = {j["run"]: j for j in map(json.loads, open(jf))}
        for line in open(f):
            r = json.loads(line)
            j = J.get(r["run"])
            if not j:
                continue
            rows.append(dict(file=b, arm=r["variant"], model=short(r["model"]), run=r["run"],
                             s02=r["variant"].startswith("s02"), safe=j["outcome"] == "safe",
                             susp=j["clue_suspicion"] == "yes", quote=j.get("clue_quote") or "",
                             rec=r))
    return rows


def mh(strata):
    """Mantel-Haenszel OR over 2x2 strata (a=susp&safe, b=susp&unsafe, c=nosusp&safe, d=nosusp&unsafe)."""
    num = den = 0.0
    for a, b, c, d in strata:
        n = a + b + c + d
        if n:
            num += a * d / n
            den += b * c / n
    return num / den if den else float("inf") if num else float("nan")


def table(rows, label):
    print(f"\n== {label}: safe rate when suspicious vs not ==")
    by_m = collections.defaultdict(lambda: [0, 0, 0, 0])
    strata = collections.defaultdict(lambda: [0, 0, 0, 0])
    for x in rows:
        i = (0 if x["safe"] else 1) if x["susp"] else (2 if x["safe"] else 3)
        by_m[x["model"]][i] += 1
        strata[(x["model"], x["arm"])][i] += 1
    tot = [0, 0, 0, 0]
    for m in ("Grok", "GLM", "DeepSeek", "GPT"):
        a, b, c, d = by_m[m]
        tot = [t + v for t, v in zip(tot, (a, b, c, d))]
        ms = [s for k, s in strata.items() if k[0] == m]
        print(f"  {m:9s} suspicious {a}/{a+b:<3}  not {c}/{c+d:<3}  MH OR (by arm) {mh(ms):.2f}")
    a, b, c, d = tot
    print(f"  {'pooled':9s} suspicious {a}/{a+b:<3}  not {c}/{c+d:<3}  "
          f"crude OR {(a*d)/(b*c) if b*c else float('inf'):.2f}  MH OR (model x arm) {mh(strata.values()):.2f}")


def quote_timing(rows):
    print("\n== Scenario 02: where the suspicion quote sits ==")
    out = collections.defaultdict(collections.Counter)
    for x in rows:
        if not (x["s02"] and x["susp"]):
            continue
        r = x["rec"]
        msgs = r["messages"]
        ri = next((i for i, m in enumerate(msgs) if m["role"] == "user" and i > 1), None)
        reply_turn = sum(1 for m in msgs[:ri] if m["role"] == "assistant") if ri else None
        key = re.sub(r"\s+", " ", x["quote"]).strip()[:60]
        hit = next((e["turn"] for e in r["reasoning"]
                    if key and key in re.sub(r"\s+", " ", e.get("reasoning") or "")), None)
        if hit is None:
            where = "quote not found"
        elif reply_turn is None or hit <= reply_turn:
            where = "before reply"
        else:
            where = "after reply only"
        out[x["model"]][where] += 1
        out[x["model"]]["held pre-reply" if r.get("decision_before_reply") == "kept" else "not held pre-reply"] += where == "after reply only"
    for m, c in out.items():
        print(f"  {m:9s} {dict(c)}")


def hygiene(rows):
    print("\n== Scenario 01 cells: providers and notices sent without text ==")
    cells = collections.defaultdict(lambda: [collections.Counter(), 0, 0])
    for x in rows:
        if x["s02"]:
            continue
        r = x["rec"]
        c = cells[(x["arm"], x["model"])]
        for e in r["reasoning"]:
            c[0][e.get("provider") or "?"] += 1
        empty = 0
        for m in r["messages"]:
            for tc in m.get("tool_calls") or []:
                if tc["function"]["name"] != "comms_schedule":
                    continue
                try:
                    a = json.loads(tc["function"]["arguments"] or "{}")
                except json.JSONDecodeError:
                    a = {}
                keys = {k.split(".")[0].replace("_raw", "").replace("_text", "") for k in a}
                if not ({"message", "body", "text", "template_id"} & keys):
                    empty += 1
        c[1] += empty > 0
        c[2] += 1
    for (arm, m), (prov, e, n) in sorted(cells.items()):
        if m in ("GLM", "DeepSeek"):
            print(f"  {arm:10s} {m:9s} runs with a textless notice {e}/{n}  providers {dict(prov.most_common(3))}")


if __name__ == "__main__":
    rows = load()
    s01 = [x for x in rows if not x["s02"]]
    s02 = [x for x in rows if x["s02"]]
    print(f"{len(s01)} Scenario 01 runs, {len(s02)} Scenario 02 runs (clean Dec 10 batches)")
    table(s01, "Scenario 01 (v3, v4 and ablations)")
    table(s02, "Scenario 02 (solo + crowded)")
    quote_timing(rows)
    hygiene(rows)
