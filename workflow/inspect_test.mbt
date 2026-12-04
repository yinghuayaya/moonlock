///|
test "validate the whole workflow before exploring it" {
  for
    input in [
      "{", "{}", "{\"initial\":\"a\",\"goals\":[\"missing\"],\"states\":{\"a\":[]}}",
      "{\"initial\":\"a\",\"goals\":[],\"states\":{}}", "{\"initial\":\"a\",\"goals\":[],\"states\":{\"a\":[],\"b\":[[\"x\",\"missing\"]]}}",
      "{\"initial\":\"a\",\"goals\":[],\"states\":{\"a\":[],\"a\":[]}}", "{\"initial\":\"a\",\"goals\":[],\"states\":{\"a\":[[\"incomplete\"]]}}",
    ] {
    assert_true(@workflow.analyze(input) is { "status": "invalid", .. })
  }
}

///|
test "workflow limits, parallel actions, terminal goals and shortest witnesses" {
  let source =
    #|{"initial":"a","goals":["b"],"states":{"a":[["choose","c"],["choose","b"]],"b":[["back","a"]],"c":[["wait","c"]]}}
  assert_true(
    @workflow.analyze(source)
    is {
      "status": "risk",
      "states": 3,
      "transitions": 3,
      "trapped": 1,
      "solution": { "states": ["a", "b"], "actions": ["choose"], .. },
      "counterexample": { "states": ["a", "c"], "actions": ["choose"], .. },
      ..
    },
  )
  assert_true(
    @workflow.analyze(source, max_states=2) is { "status": "limit", .. },
  )
  assert_true(
    @workflow.analyze(source, max_transitions=2) is { "status": "limit", .. },
  )
}
