///|
/// An edge is [action, destination]. Array order breaks shortest-path ties.
#derive(FromJson)
pub struct Model {
  initial : String
  goals : Array[String]
  states : Map[String, Array[(String, String)]]
}

///|
pub fn read_model(source : String) -> Model raise {
  let model : Model = @json.from_json(
    @json.parse(source, reject_duplicate_keys=true),
  )
  if !model.states.contains(model.initial) {
    fail("Unknown initial state: " + model.initial)
  }
  for goal in model.goals {
    if !model.states.contains(goal) {
      fail("Unknown goal: " + goal)
    }
  }
  for state, edges in model.states {
    for edge in edges {
      if !model.states.contains(edge.1) {
        fail("Unknown destination " + edge.1 + " from " + state)
      }
    }
  }
  model
}

///|
fn path_json(trace : @reachability.Trace[String, String]?) -> Json {
  guard trace is Some(path) else { return Json::null() }
  {
    "states": @json.to_json(path.states),
    "actions": @json.to_json(path.actions),
  }
}

///|
/// Analyze a JSON workflow. Malformed models and resource limits have
/// distinct statuses and never produce a reachability verdict.
pub fn analyze(
  source : String,
  max_states~ : Int32 = 40000,
  max_transitions~ : Int32 = 160000,
) -> Json {
  let model = read_model(source) catch {
    error =>
      return { "status": "invalid", "error": @json.to_json(error.to_string()) }
  }
  let goals : Map[String, Bool] = Map([])
  for goal in model.goals {
    goals[goal] = true
  }
  let result = @reachability.inspect(
    model.initial,
    successors=s => model.states.get(s).unwrap(),
    is_goal=s => goals.contains(s),
    max_states~,
    max_transitions~,
  )
  match result {
    Err(reason) => {
      let message = match reason {
        StateLimit(n) => "State limit exceeded: \{n}"
        TransitionLimit(n) => "Transition limit exceeded: \{n}"
        InvalidLimits => "Invalid search limits"
      }
      { "status": "limit", "error": @json.to_json(message) }
    }
    Ok(report) => {
      let status = match report.verdict() {
        AllCanFinish => "safe"
        CanGetStuck => "risk"
        CannotFinish => "impossible"
      }
      {
        "status": @json.to_json(status),
        "states": @json.to_json(report.state_count),
        "transitions": @json.to_json(report.transition_count),
        "trapped": @json.to_json(report.trapped_count),
        "solution": path_json(report.solution),
        "counterexample": path_json(report.counterexample),
      }
    }
  }
}
