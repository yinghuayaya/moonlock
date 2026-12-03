///|
test "regression: all paths through the repaired setup can finish" {
  @reachability.assert_finishable(
    @installer.initial(),
    successors=p => @installer.successors(p, repaired=true),
    is_goal=@installer.is_goal,
  )
}

///|
test "shortest counterexample reaches the broken help loop" {
  let result = @reachability.inspect(
    @installer.initial(),
    successors=p => @installer.successors(p, repaired=false),
    is_goal=@installer.is_goal,
  )
  guard result is Ok(report) && report.counterexample is Some(path) else {
    fail("missing counterexample")
  }
  assert_true(path.actions == [ChooseCustom, Back, ChooseQuick, SkipSettings])
  assert_eq(report.trapped_count, 2)
  assert_true(path.states.last() == Some(Review(ready=false)))
}
