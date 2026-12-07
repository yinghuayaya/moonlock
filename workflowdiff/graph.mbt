///|
priv suberror Exhausted {
  Exhausted(String)
}

///|
#derive(ToJson)
priv struct Summary {
  status : String
  states : Int32
  transitions : Int32
  trapped : Int32
}

///|
priv struct Graph {
  model : @workflow.Model
  goals : Map[String, Bool]
  // Each hop points one edge closer to a terminal goal.
  hop : Map[String, (String, String)]
  summary : Summary
}

///|
fn Graph::can_finish(self : Graph, state : String) -> Bool {
  self.goals.contains(state) || self.hop.contains(state)
}

///|
fn Graph::steps(self : Graph, state : String) -> Array[(String, String)] {
  if self.goals.contains(state) {
    []
  } else {
    self.model.states[state]
  }
}

///|
fn Graph::completion(self : Graph, start : String) -> Json {
  let states = [start]
  let actions = []
  let mut state = start
  while self.hop.get(state) is Some((action, next)) {
    actions.push(action)
    states.push(next)
    state = next
  }
  { "actions": @json.to_json(actions), "states": @json.to_json(states) }
}

///|
fn index_graph(
  model : @workflow.Model,
  max_states : Int32,
  max_transitions : Int32,
) -> Graph raise Exhausted {
  let goals : Map[String, Bool] = Map([])
  for goal in model.goals {
    goals[goal] = true
  }
  let states = [model.initial]
  let reverse : Map[String, Array[(String, String)]] = Map([])
  reverse[model.initial] = []
  let finish = []
  let mut head = 0
  let mut edges = 0
  while head < states.length() {
    let state = states[head]
    head += 1
    if goals.contains(state) {
      finish.push(state)
      continue
    }
    for (action, next) in model.states[state] {
      if edges >= max_transitions {
        raise Exhausted("transition limit exceeded")
      }
      edges += 1
      if !reverse.contains(next) {
        if states.length() >= max_states {
          raise Exhausted("state limit exceeded")
        }
        states.push(next)
        reverse[next] = []
      }
      reverse[next].push((state, action))
    }
  }
  let hop : Map[String, (String, String)] = Map([])
  head = 0
  while head < finish.length() {
    let dest = finish[head]
    head += 1
    for (parent, action) in reverse[dest] {
      if !goals.contains(parent) && !hop.contains(parent) {
        hop[parent] = (action, dest)
        finish.push(parent)
      }
    }
  }
  let trapped = states.length() - finish.length()
  let status = if trapped == 0 {
    "safe"
  } else if trapped == states.length() {
    "impossible"
  } else {
    "risk"
  }
  {
    model,
    goals,
    hop,
    summary: { status, states: states.length(), transitions: edges, trapped, },
  }
}

///|
fn error_report(status : String, phase : String, message : String) -> Json {
  {
    "status": @json.to_json(status),
    "phase": @json.to_json(phase),
    "error": @json.to_json(message),
  }
}

///|
fn read_graph(
  source : String,
  phase : String,
  max_states : Int32,
  max_transitions : Int32,
) -> Result[Graph, Json] {
  let model = @workflow.read_model(source) catch {
    e => return Err(error_report("invalid", phase, e.to_string()))
  }
  let graph = index_graph(model, max_states, max_transitions) catch {
    Exhausted(message) => return Err(error_report("limit", phase, message))
  }
  Ok(graph)
}
