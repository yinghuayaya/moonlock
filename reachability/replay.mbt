///|
/// The action index identifies the first step that no longer replays.
#derive(Debug, Eq)
pub(all) enum ReplayError {
  InvalidLength
  WrongInitialState
  AfterGoal(Int32)
  IllegalStep(Int32)
}

///|
/// Validate an externally stored witness, including its state sequence.
/// Accepts partial runs. An action may have several possible destinations.
pub fn[S : Eq, A : Eq] validate_trace(
  initial : S,
  states : Array[S],
  actions : Array[A],
  successors~ : (S) -> Array[(A, S)],
  is_goal~ : (S) -> Bool,
) -> Result[Unit, ReplayError] {
  guard states.length() > 0 && states.length() - 1 == actions.length() else {
    return Err(InvalidLength)
  }
  guard states[0] == initial else { return Err(WrongInitialState) }
  for index, action in actions {
    let current = states[index]
    if is_goal(current) {
      return Err(AfterGoal(index))
    }
    if !successors(current)
      .iter()
      .any(pair => pair.0 == action && pair.1 == states[index + 1]) {
      return Err(IllegalStep(index))
    }
  }
  Ok(())
}
