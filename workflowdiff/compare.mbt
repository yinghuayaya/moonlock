// A baseline subset contains every state reachable after the shared actions.
// Keep one source per destination to recover a concrete path for each witness.

///|
priv struct Step {
  parents : Map[String, String]
  mut target : Int32
}

///|
priv struct Subset {
  states : Array[String]
  all_finish : Bool
  mut moves : Map[String, Step]?
}

///|
priv struct Pair {
  subset : Int32
  candidate : String
  parent : Int32
  action : String
}

///|
priv struct Budget {
  max_states : Int32
  max_transitions : Int32
  mut used : Int32
}

///|
fn Budget::edge(self : Budget) -> Unit raise Exhausted {
  if self.used >= self.max_transitions {
    raise Exhausted("comparison transition budget exceeded")
  }
  self.used += 1
}

///|
fn Subset::expand(
  self : Subset,
  graph : Graph,
  budget : Budget,
) -> Map[String, Step] raise Exhausted {
  if self.moves is Some(cache) {
    return cache
  }
  let moves : Map[String, Step] = Map([])
  for state in self.states {
    for (action, next) in graph.steps(state) {
      budget.edge()
      let step = match moves.get(action) {
        Some(step) => step
        None => {
          let step = { parents: Map([]), target: -1, }
          moves[action] = step
          step
        }
      }
      if !step.parents.contains(next) {
        step.parents[next] = state
      }
    }
  }
  self.moves = Some(moves)
  moves
}

///|
fn Step::intern(
  self : Step,
  graph : Graph,
  ids : Map[Array[String], Int32],
  subsets : Array[Subset],
) -> Int32 {
  if self.target >= 0 {
    return self.target
  }
  let states = self.parents.keys().collect()
  states.sort()
  let target = match ids.get(states) {
    Some(index) => index
    None => {
      let index = subsets.length()
      ids[states] = index
      subsets.push({
        states,
        all_finish: states.iter().all(s => graph.can_finish(s)),
        moves: None,
      })
      index
    }
  }
  self.target = target
  target
}

///|
fn witness(
  graph : Graph,
  subsets : Array[Subset],
  pairs : Array[Pair],
  last : Int32,
) -> Json {
  let mut pair = pairs[last]
  let mut state = subsets[pair.subset].states[0]
  let completion = graph.completion(state)
  let before = [state]
  let after = [pair.candidate]
  let actions = []
  while pair.parent >= 0 {
    let parent = pairs[pair.parent]
    let steps = subsets[parent.subset].moves.unwrap()
    state = steps[pair.action].parents[state]
    actions.push(pair.action)
    before.push(state)
    after.push(parent.candidate)
    pair = parent
  }
  before.rev_in_place()
  after.rev_in_place()
  actions.rev_in_place()
  {
    "actions": @json.to_json(actions),
    "baseline_states": @json.to_json(before),
    "candidate_states": @json.to_json(after),
    "baseline_completion": completion,
  }
}

///|
fn find_regression(
  baseline : Graph,
  candidate : Graph,
  budget : Budget,
) -> Json? raise Exhausted {
  if !baseline.can_finish(baseline.model.initial) ||
    candidate.summary.trapped == 0 {
    return None
  }
  let states = [baseline.model.initial]
  let subsets = [{ states, all_finish: true, moves: None, }]
  let subset_ids : Map[Array[String], Int32] = Map([])
  subset_ids[states] = 0
  let pairs = [
    { subset: 0, candidate: candidate.model.initial, parent: -1, action: "", },
  ]
  let seen : Map[(Int32, String), Bool] = Map([])
  seen[(0, candidate.model.initial)] = true
  let mut head = 0
  while head < pairs.length() {
    let pair = pairs[head]
    let subset = subsets[pair.subset]
    if subset.all_finish && !candidate.can_finish(pair.candidate) {
      return Some(witness(baseline, subsets, pairs, head))
    }
    let next_states = candidate.steps(pair.candidate)
    if !next_states.is_empty() {
      let moves = subset.expand(baseline, budget)
      for (action, next) in next_states {
        budget.edge()
        if moves.get(action) is Some(step) {
          let target = step.intern(baseline, subset_ids, subsets)
          let key = (target, next)
          if !seen.contains(key) {
            if pairs.length() >= budget.max_states {
              raise Exhausted("comparison state budget exceeded")
            }
            seen[key] = true
            pairs.push({
              subset: target,
              candidate: next,
              parent: head,
              action,
            })
          }
        }
      }
    }
    head += 1
  }
  None
}

///|
/// Find the shortest shared action sequence after which every baseline outcome
/// can still finish but a candidate outcome cannot. Goals end a run.
/// Limits apply separately to both graph indexes and the comparison product.
/// Product transitions count examined baseline edges per unique subset and
/// examined candidate edges per visited pair, including unmatched actions.
pub fn compare(
  baseline : String,
  candidate : String,
  max_states~ : Int32 = 40000,
  max_transitions~ : Int32 = 160000,
) -> Json {
  if max_states < 1 || max_transitions < 0 {
    return error_report("limit", "comparison", "invalid search limits")
  }
  let old = match
    read_graph(baseline, "baseline", max_states, max_transitions) {
    Ok(graph) => graph
    Err(e) => return e
  }
  let current = match
    read_graph(candidate, "candidate", max_states, max_transitions) {
    Ok(graph) => graph
    Err(e) => return e
  }
  let diff = find_regression(old, current, {
    max_states,
    max_transitions,
    used: 0,
  }) catch {
    Exhausted(message) => return error_report("limit", "comparison", message)
  }
  {
    "status": @json.to_json(
      if diff is Some(_) {
        "regression"
      } else {
        "no_regression"
      },
    ),
    "baseline": @json.to_json(old.summary),
    "candidate": @json.to_json(current.summary),
    "witness": diff.unwrap_or(Json::null()),
  }
}
