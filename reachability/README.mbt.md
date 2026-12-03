# Goal reachability for MoonBit tests

Import `yinghuayaya/moonlock/reachability` in your package. Provide immutable
states, their labelled one-step successors and a predicate for terminal goals.
This runnable example treats step 2 as finished.

```mbt check
///|
test "the setup can finish, including after a retry" {
  @reachability.assert_finishable(
    0,
    successors=fn(step) {
      match step {
        0 => [("continue", 1)]
        1 => [("retry", 0), ("finish", 2)]
        _ => []
      }
    },
    is_goal=step => step == 2,
  )
}
```

`inspect` returns either an exact report or a search limit. A counterexample
reaches a state from which all goals are inaccessible. A path contains its
initial state even when it takes zero actions. The first goal ends a run.
