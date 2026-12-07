///|
test "risk to risk detects a new redirected submission with its old recovery suffix" {
  let old =
    #|{"initial":"start","goals":["done"],"states":{"start":[["cancel","lost"],["submit","review"]],"lost":[],"review":[["approve","done"]],"done":[]}}
  let newer =
    #|{"initial":"draft","goals":["accepted"],"states":{"draft":[["cancel","aborted"],["submit","unassigned"],["fast","accepted"]],"aborted":[],"unassigned":[["note","unassigned"]],"accepted":[]}}
  assert_true(
    @workflowdiff.compare(old, newer)
    is {
      "status": "regression",
      "baseline": {
        "status": "risk",
        "states": 4,
        "transitions": 3,
        "trapped": 1,
        ..
      },
      "candidate": {
        "status": "risk",
        "states": 4,
        "transitions": 4,
        "trapped": 2,
        ..
      },
      "witness": {
        "actions": ["submit"],
        "baseline_states": ["start", "review"],
        "candidate_states": ["draft", "unassigned"],
        "baseline_completion": {
          "actions": ["approve"],
          "states": ["review", "done"],
          ..
        },
        ..
      },
      ..
    },
  )
}

///|
test "existing nondeterministic traps do not cause self regressions, but a later shared action can establish one" {
  let old =
    #|{"initial":"s","goals":["g"],"states":{"s":[["start","dead"],["start","work"],["finish","g"]],"work":[["apply","ready"]],"ready":[["finish","g"]],"dead":[],"g":[]}}
  let newer =
    #|{"initial":"s","goals":["g"],"states":{"s":[["start","desk"],["finish","g"]],"desk":[["apply","dead"],["finish","g"]],"dead":[],"g":[]}}
  assert_true(
    @workflowdiff.compare(old, old)
    is { "status": "no_regression", "witness": Null, .. },
  )
  assert_true(
    @workflowdiff.compare(old, newer)
    is {
      "status": "regression",
      "witness": {
        "actions": ["start", "apply"],
        "baseline_states": ["s", "work", "ready"],
        "candidate_states": ["s", "desk", "dead"],
        "baseline_completion": {
          "actions": ["finish"],
          "states": ["ready", "g"],
          ..
        },
        ..
      },
      ..
    },
  )
}

///|
test "a new nondeterministic outcome on the shortest shared input wins over a longer path" {
  let old =
    #|{"initial":"s","goals":["g"],"states":{"s":[["later","work"],["now","g"]],"work":[["later","g"]],"g":[]}}
  let newer =
    #|{"initial":"s","goals":["g"],"states":{"s":[["later","work"],["now","g"],["now","dead"]],"work":[["later","dead"],["finish","g"]],"g":[],"dead":[]}}
  assert_true(
    @workflowdiff.compare(old, newer)
    is {
      "status": "regression",
      "witness": {
        "actions": ["now"],
        "candidate_states": ["s", "dead"],
        "baseline_completion": { "actions": [], "states": ["g"], .. },
        ..
      },
      ..
    },
  )
}

///|
test "terminal states ignore declared outgoing edges and zero step regressions have complete evidence" {
  let old =
    #|{"initial":"old","goals":["old"],"states":{"old":[["continue","other"]],"other":[]}}
  let newer =
    #|{"initial":"new","goals":[],"states":{"new":[]}}
  assert_true(
    @workflowdiff.compare(old, newer, max_states=1, max_transitions=0)
    is {
      "status": "regression",
      "baseline": { "states": 1, "transitions": 0, .. },
      "witness": {
        "actions": [],
        "baseline_states": ["old"],
        "candidate_states": ["new"],
        "baseline_completion": { "actions": [], "states": ["old"], .. },
        ..
      },
      ..
    },
  )
  let changed =
    #|{"initial":"new","goals":["done"],"states":{"new":[["continue","lost"],["finish","done"]],"done":[],"lost":[]}}
  assert_true(
    @workflowdiff.compare(old, changed)
    is { "status": "no_regression", "candidate": { "status": "risk", .. }, .. },
  )
}

///|
test "invalid input and each budget phase stay inconclusive" {
  let one =
    #|{"initial":"g","goals":["g"],"states":{"g":[]}}
  let old =
    #|{"initial":"s","goals":["g"],"states":{"s":[["a","s"],["b","q"],["go","g"]],"q":[["a","q"],["b","q"],["go","g"]],"g":[]}}
  let newer =
    #|{"initial":"s","goals":["g"],"states":{"s":[["a","q"],["b","s"],["go","g"],["bad","dead"]],"q":[["a","q"],["b","q"],["go","g"]],"g":[],"dead":[]}}
  assert_true(
    @workflowdiff.compare("{}", one)
    is { "status": "invalid", "phase": "baseline", .. },
  )
  assert_true(
    @workflowdiff.compare(one, "{}")
    is { "status": "invalid", "phase": "candidate", .. },
  )
  assert_true(
    @workflowdiff.compare(one, one, max_states=0) is { "status": "limit", .. },
  )
  assert_true(
    @workflowdiff.compare(old, newer, max_states=2)
    is { "status": "limit", "phase": "baseline", .. },
  )
  assert_true(
    @workflowdiff.compare(one, newer, max_transitions=0)
    is { "status": "limit", "phase": "candidate", .. },
  )
  assert_true(
    @workflowdiff.compare(old, newer, max_states=4)
    is { "status": "limit", "phase": "comparison", .. },
  )
  assert_true(
    @workflowdiff.compare(old, newer, max_transitions=7)
    is { "status": "limit", "phase": "comparison", .. },
  )
  assert_true(
    @workflowdiff.compare(old, newer)
    is { "status": "no_regression", "witness": Null, .. },
  )
}
