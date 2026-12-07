// Small independent oracle. It explores pairs of complete outcome sets and
// computes goal reachability by repeated relaxation on four states.

///|
fn transitions(seed : Int32) -> Array[Array[Int32]] {
  let choose = fn(target : Int32, flag : Int32) {
    if (seed & flag) != 0 {
      (1 << target) | 4
    } else {
      1 << target
    }
  }
  [
    [choose(1, 1), if (seed & 4) == 0 { 8 } else { 4 }],
    [choose(0, 2), if (seed & 8) == 0 { 4 } else { 8 }],
    [0, 0],
    [0, 0],
  ]
}

///|
fn step(graph : Array[Array[Int32]], mask : Int32, action : Int32) -> Int32 {
  let mut next = 0
  for state in 0..<4 {
    if (mask & (1 << state)) != 0 {
      next = next | graph[state][action]
    }
  }
  next
}

///|
fn can_finish_mask(graph : Array[Array[Int32]]) -> Int32 {
  let mut mask = 8
  for _ in 0..<4 {
    for state, moves in graph {
      if ((moves[0] | moves[1]) & mask) != 0 {
        mask = mask | (1 << state)
      }
    }
  }
  mask
}

///|
fn shortest(old : Array[Array[Int32]], newer : Array[Array[Int32]]) -> Int32? {
  let good_old = can_finish_mask(old)
  let good_new = can_finish_mask(newer)
  let queue = [(1, 1, 0)]
  let seen = Array::make(256, false)
  seen[17] = true
  let mut head = 0
  while head < queue.length() {
    let (a, b, depth) = queue[head]
    head += 1
    if (a & good_old) == a && (b & good_new) != b {
      return Some(depth)
    }
    for action in 0..<2 {
      let na = step(old, a, action)
      let nb = step(newer, b, action)
      let id = na * 16 + nb
      if na != 0 && nb != 0 && !seen[id] {
        seen[id] = true
        queue.push((na, nb, depth + 1))
      }
    }
  }
  None
}

///|
fn source(graph : Array[Array[Int32]]) -> String {
  let states : Map[String, Array[(String, String)]] = Map([])
  for i, moves in graph {
    let edges = []
    for j, mask in moves {
      for dest in 0..<4 {
        if (mask & (1 << dest)) != 0 {
          edges.push((j.to_string(), dest.to_string()))
        }
      }
    }
    states[i.to_string()] = edges
  }
  let json : Json = {
    "initial": "0",
    "goals": ["3"],
    "states": @json.to_json(states),
  }
  json.stringify()
}

///|
test "256 nondeterministic model pairs agree with an independent subset-pair oracle on shortest regression depth" {
  for i in 0..<16 {
    let old = transitions(i)
    for j in 0..<16 {
      let newer = transitions(j)
      let expected = shortest(old, newer)
      let report = @workflowdiff.compare(source(old), source(newer))
      match report {
        { "status": "no_regression", "witness": Null, .. } =>
          assert_true(expected is None)
        {
          "status": "regression",
          "witness": { "actions": Array(actions), .. },
          ..
        } => assert_true(expected == Some(actions.length()))
        _ => fail(report.stringify())
      }
    }
  }
}
