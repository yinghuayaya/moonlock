# JSON workflow models

Describe a finite workflow with an initial state, terminal goals and ordered outgoing edges. Each edge is an action label and its destination. States and labels are strings. The same action may lead to different destinations.

```json
{"initial":"draft","goals":["done"],"states":{"draft":[["submit","done"]],"done":[]}}
```

From the repository root, run `node scripts/check-flow.mjs path/to/model.json`. The command writes a JSON report with reachable-state, transition and trapped-state counts. Each witness includes the initial state, actions and subsequent states. Exit code 0 means every reachable state can finish, 1 means a reachable trap or an unsolvable model, and 2 means invalid input, an unreadable file or a search limit. Duplicate keys, undeclared destinations and undeclared initial or goal states are rejected. Goals end the run.

MoonBit callers can import `yinghuayaya/moonlock/workflow` and call `analyze(source, max_states=..., max_transitions=...)`. The default budgets are 40,000 reachable states and 160,000 enumerated edges.
