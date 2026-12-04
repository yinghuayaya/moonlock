///|
test "replay persisted traces against a changed nondeterministic model" {
  let successors = fn(s : Int32) {
    if s == 0 {
      [("advance", 1), ("advance", 2)]
    } else {
      [("advance", 3)]
    }
  }
  let is_goal = s => s == 2
  let check = (states, actions) => {
    @reachability.validate_trace(0, states, actions, successors~, is_goal~)
  }
  assert_true(check([0], []) == Ok(()))
  assert_true(check([0, 2], ["advance"]) == Ok(()))
  assert_true(check([0, 1, 3], ["advance", "advance"]) == Ok(()))
  assert_true(check([], []) == Err(InvalidLength))
  assert_true(check([0, 2], []) == Err(InvalidLength))
  assert_true(check([1], []) == Err(WrongInitialState))
  assert_true(check([0, 2, 3], ["advance", "advance"]) == Err(AfterGoal(1)))
  assert_true(check([0, 1, 2], ["advance", "advance"]) == Err(IllegalStep(1)))
  assert_true(check([0, 1], ["skip"]) == Err(IllegalStep(0)))
}
