///|
/// A shortest unit-cost path, including its initial and final states.
#derive(Debug)
pub struct Trace[S, A] {
  states : Array[S]
  actions : Array[A]
}

///|
/// Exact counts after exhaustive exploration. Goal states are terminal.
#derive(Debug)
pub struct Report[S, A] {
  state_count : Int32
  transition_count : Int32
  trapped_count : Int32
  solution : Trace[S, A]?
  counterexample : Trace[S, A]?
}

///|
#derive(Debug, Eq)
pub(all) enum Verdict {
  AllCanFinish
  CanGetStuck
  CannotFinish
}

///|
pub fn[S, A] Report::verdict(self : Report[S, A]) -> Verdict {
  match (self.solution, self.counterexample) {
    (None, _) => CannotFinish
    (_, Some(_)) => CanGetStuck
    _ => AllCanFinish
  }
}

///|
/// An incomplete search never produces a safety verdict.
#derive(Debug, Eq)
pub(all) enum Limit {
  StateLimit(Int32)
  TransitionLimit(Int32)
  InvalidLimits
}

///|
fn[S, A] trace(
  states : Array[S],
  parents : Array[(Int32, A)],
  target : Int32,
) -> Trace[S, A]? {
  if target < 0 {
    return None
  }
  let frames = [states[target]]
  let actions = []
  let mut id = target
  // The initial state has no incoming action. parents[i-1] belongs to state i.
  while id != 0 {
    let (parent, action) = parents[id - 1]
    actions.push(action)
    frames.push(states[parent])
    id = parent
  }
  frames.rev_in_place()
  actions.rev_in_place()
  Some({ states: frames, actions, })
}

///|
/// Check if a goal remains reachable after every legal sequence of actions.
/// Enumerate immediate successors in a stable order for reproducible ties.
/// States used as keys must remain immutable. Goal states finish the run.
/// The limits count distinct states (including initial) and enumerated edges
/// (including self-loops and parallel edges). Each successors call must terminate.
pub fn[S : Hash + Eq, A] inspect(
  initial : S,
  successors~ : (S) -> Array[(A, S)],
  is_goal~ : (S) -> Bool,
  max_states~ : Int32 = 40000,
  max_transitions~ : Int32 = 160000,
) -> Result[Report[S, A], Limit] {
  inspect_iter(
    initial,
    successors=s => successors(s).iter(),
    is_goal~,
    max_states~,
    max_transitions~,
  )
}

///|
/// Enumerate each successor lazily. An over-budget transition is observed,
/// but not stored. This bounds consumption even for very high fan-out.
pub fn[S : Hash + Eq, A] inspect_iter(
  initial : S,
  successors~ : (S) -> Iter[(A, S)],
  is_goal~ : (S) -> Bool,
  max_states~ : Int32 = 40000,
  max_transitions~ : Int32 = 160000,
) -> Result[Report[S, A], Limit] {
  if max_states < 1 || max_transitions < 0 {
    return Err(InvalidLimits)
  }
  let states = [initial]
  let ids : Map[S, Int32] = Map([])
  ids[initial] = 0
  let parents : Array[(Int32, A)] = []
  let predecessors : Array[Array[Int32]] = [[]]
  let goals = []
  let mut edges = 0
  let mut head = 0
  while head < states.length() {
    let state = states[head]
    if is_goal(state) {
      goals.push(head)
    } else {
      for (action, next) in successors(state) {
        if edges >= max_transitions {
          return Err(TransitionLimit(max_transitions))
        }
        edges += 1
        let dest = match ids.get(next) {
          Some(index) => index
          None => {
            let index = states.length()
            if index >= max_states {
              return Err(StateLimit(max_states))
            }
            ids[next] = index
            states.push(next)
            parents.push((head, action))
            predecessors.push([])
            index
          }
        }
        predecessors[dest].push(head)
      }
    }
    head += 1
  }
  let first_goal = if goals.is_empty() { -1 } else { goals[0] }
  let can_finish = Array::make(states.length(), false)
  for goal in goals {
    can_finish[goal] = true
  }
  head = 0
  while head < goals.length() {
    for parent in predecessors[goals[head]] {
      if !can_finish[parent] {
        can_finish[parent] = true
        goals.push(parent)
      }
    }
    head += 1
  }
  let mut first_trap = -1
  let mut trapped_count = 0
  for i, reachable in can_finish {
    if !reachable {
      if first_trap == -1 {
        first_trap = i
      }
      trapped_count += 1
    }
  }
  Ok({
    state_count: states.length(),
    transition_count: edges,
    trapped_count,
    solution: trace(states, parents, first_goal),
    counterexample: trace(states, parents, first_trap),
  })
}

///|
/// Test assertion for the same property as inspect. A failure includes the
/// shortest action sequence or the search limit that prevented a conclusion.
pub fn[S : Hash + Eq, A : Debug] assert_finishable(
  initial : S,
  successors~ : (S) -> Array[(A, S)],
  is_goal~ : (S) -> Bool,
  max_states~ : Int32 = 40000,
  max_transitions~ : Int32 = 160000,
) -> Unit raise {
  match inspect(initial, successors~, is_goal~, max_states~, max_transitions~) {
    Err(limit) =>
      fail("Incomplete reachability search: " + @debug.to_string(limit))
    Ok(report) =>
      if report.counterexample is Some(path) {
        fail(
          "Goal unreachable after \{path.actions.length()} step(s): " +
          @debug.to_string(path.actions),
        )
      }
  }
}
