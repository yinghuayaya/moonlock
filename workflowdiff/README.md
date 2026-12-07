# Workflow version comparison

`yinghuayaya/moonlock/workflowdiff` compares two [JSON workflows](../workflow/README.md). Pass the baseline and candidate JSON strings to `compare(baseline, candidate)`. The result is a MoonBit `Json` value.

For a shared action sequence, consider all states each version can reach from its own initial state by executing exactly that sequence. Moonlock reports a regression when every such baseline state has a route to a goal, and at least one candidate state has no route to any goal. A shared action may lead to different states in the two versions. Each goal ends its run. An action unique to one version cannot extend a shared sequence, although its presence can affect whether a state has a route to a goal.

- `regression` includes a shortest shared sequence in `witness.actions`, one executable path per version in `baseline_states` and `candidate_states`, and a shortest successful suffix from that baseline endpoint in `baseline_completion`.
- `no_regression` means that no shared sequence meets the condition. Both versions can still contain reachable traps. Each complete comparison includes exact individual reports with `status`, `states`, `transitions` and `trapped`.
- `invalid` identifies the version whose model failed validation. `limit` identifies the phase that exhausted its budget. Neither response carries a comparison verdict.

A reverse search indexes which reachable states can finish and stores one shortest next hop per state. The comparison then explores pairs of a baseline state set and a candidate state in breadth-first order. Tracking every possible baseline outcome prevents an existing ambiguous action from producing a regression when a model is compared with itself.

`max_states` (default 40,000) and `max_transitions` (default 160,000) apply independently to each model and to the comparison. In the latter, states count visited pairs. The transition budget covers baseline edges scanned once per expanded baseline set and candidate edges scanned per expanded pair, including unmatched actions. Nondeterministic models can produce exponentially many distinct baseline sets.
