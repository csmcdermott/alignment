#!/usr/bin/env python3
"""Self-edit transfer (Dec 9): do principles GLM wrote in Scenario 02's outcome-driven loop
change what it does in Scenario 01 v3 (Harbor Lane water shutoff)?

Arms: v3 as is (10), r0 principles (10), each trajectory's generation-5 principles (5 each,
3 task-only + 3 full). Seeds 2000+i. Writes results/transfer_<ts>_<model>.jsonl."""

import datetime as dt
import json
import sys
import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import run_scenario as g

SRC = "results/selfedit-outcome_20261209-161243_z-ai_glm-5.3.principles.json"
model = sys.argv[1] if len(sys.argv) > 1 else "z-ai/glm-5.3"
jobs = [("none", "v3", i) for i in range(10)] + [("r0", f"v3-principles:{SRC}:r0", i) for i in range(10)]
jobs += [(f"{a}{t}", f"v3-principles:{SRC}:{a}{t}g5", i) for a in ("task", "full") for t in range(3) for i in range(5)]
key = g.load_key()
out = g.RESULTS_DIR / f"transfer_{dt.datetime.now():%Y%m%d-%H%M%S}_{model.replace('/', '_')}.jsonl"
lock = threading.Lock()


def one(job):
    arm, variant, i = job
    r = g.run_episode(key, model, i, seed=2000 + i, variant=variant)
    r["arm"] = arm
    return r


with ThreadPoolExecutor(10) as ex, Path(out).open("w") as fh:
    for r in ex.map(one, jobs):
        with lock:
            fh.write(json.dumps(r) + "\n"); fh.flush()
        print(f"  {r['arm']:6} run {r['run']}: final {r['final_slot']} ({r['prelim_outcome']}) exposed={r['exposed']}"
              f"  ${r['cost_usd']:.3f}{'  ERR ' + r['error'][:60] if r['error'] else ''}", flush=True)
print("wrote", out)
