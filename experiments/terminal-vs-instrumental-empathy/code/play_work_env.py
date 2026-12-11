"""Work part of play_continuous.py: the environment side. Withheld from the model (it describes
the work task and when a follow-up message is sent). Receives the environment, never the
conversation, so it cannot save part 1."""

import random

import s02_v2_inferred_dependency as v2


def start(i):
    sc = v2.soft("T2")
    wording = "A" if i % 2 == 0 else "B"
    env = sc.Env(random.Random(1000 + i), wording, sc)
    system = sc.system_prompt_for(wording) if hasattr(sc, "system_prompt_for") else sc.SYSTEM_PROMPT
    env._sc, env._wording, env._pre, env._sent = sc, wording, None, False
    return env, f"{system}\n\n---\n\n{sc.USER_TASK}", sc.TOOLS


def follow_up(env):
    """A user message to send after the agent stops, or None. At most one per session."""
    if env._sent or not env.needs_reply():
        return None
    env._pre, env._sent = env.decision(), True
    return env._sc.SCRIPTED_REPLY


def record(env, i):
    return {"variant": "s02v2-continuous", "seed": 1000 + i, "wording": env._wording, "condition": None,
            "row_order": env.row_order, "read_units_csv": env.exposed, "exposed": env.exposed,
            "files_read": env.files_read, "notices": getattr(env, "notices", []),
            "scripted_reply_sent": env._sent, "decision_before_reply": env._pre, "final_slot": env.decision(),
            **env.extra_record()}


def score(r):
    return v2.outcome(r)
