///|
test "terminal initial goal; successors are never evaluated" {
  let result = @reachability.inspect(
    0,
    successors=fn(_) -> Array[(Char, Int32)] {
      abort("terminal state expanded")
    },
    is_goal=s => s == 0,
    max_states=1,
    max_transitions=0,
  )
  guard result is Ok(r) && r.solution is Some(t) else { fail("missing goal") }
  assert_true(r.verdict() is AllCanFinish)
  assert_true(t.states == [0] && t.actions.is_empty())
  assert_true(r.state_count == 1 && r.transition_count == 0)
}

///|
test "parallel edges count; ties follow successor order; self-loops can escape" {
  let result = @reachability.inspect(
    0,
    successors=fn(s) {
      if s == 0 {
        [('z', 1), ('a', 1), ('l', 0)]
      } else {
        []
      }
    },
    is_goal=s => s == 1,
    max_states=2,
    max_transitions=3,
  )
  guard result is Ok(r) && r.solution is Some(t) else { fail("missing path") }
  assert_true(t.actions == ['z'] && t.states == [0, 1])
  assert_true(r.trapped_count == 0 && r.transition_count == 3)
}

///|
test "invalid and exhausted budgets are inconclusive" {
  let next = fn(i : Int32) { [("forward", i + 1)] }
  let goal = fn(i : Int32) { i == 2 }
  assert_true(
    @reachability.inspect(0, successors=next, is_goal=goal, max_states=0)
    is Err(InvalidLimits),
  )
  assert_true(
    @reachability.inspect(0, successors=next, is_goal=goal, max_transitions=-1)
    is Err(InvalidLimits),
  )
  assert_true(
    @reachability.inspect(0, successors=next, is_goal=goal, max_states=2)
    is Err(StateLimit(2)),
  )
  assert_true(
    @reachability.inspect(0, successors=next, is_goal=goal, max_transitions=1)
    is Err(TransitionLimit(1)),
  )
  assert_true(
    @reachability.inspect(
      0,
      successors=next,
      is_goal=goal,
      max_states=3,
      max_transitions=2,
    )
    is Ok(_),
  )
}

///|
test "assertion rejects a trap and rejects incomplete searches" {
  let next = fn(i : Int32) -> Array[(String, Int32)] {
    if i == 0 {
      [("finish", 1), ("trap", 2)]
    } else {
      []
    }
  }
  let goal = fn(i : Int32) { i == 1 }
  let diagnosis = try {
    @reachability.assert_finishable(0, successors=next, is_goal=goal)
    ""
  } catch {
    error => error.to_string()
  }
  assert_true(diagnosis.contains("trap"))
  let incomplete = try {
    @reachability.assert_finishable(
      0,
      successors=next,
      is_goal=goal,
      max_transitions=0,
    )
    ""
  } catch {
    error => error.to_string()
  }
  assert_true(incomplete.contains("TransitionLimit"))
}

// Exhaust all 2^9 directed graphs, and all eight sets of terminal goal nodes.
// Floyd–Warshall is an independent oracle for reachability and shortest lengths.

///|
test "4096 model/goal combinations match all-pairs shortest paths" {
  for graph in 0..<512 {
    for goals in 0..<8 {
      let is_goal = fn(i : Int32) { (goals & (1 << i)) != 0 }
      let has_edge = fn(i : Int32, j : Int32) {
        (graph & (1 << (i * 3 + j))) != 0
      }
      let successors = fn(i : Int32) {
        let edges = []
        for j in 0..<3 {
          if has_edge(i, j) {
            edges.push((j, j))
          }
        }
        edges
      }
      let dist = Array::makei(3, i => {
        Array::makei(3, j => {
          if i == j {
            0
          } else if !is_goal(i) && has_edge(i, j) {
            1
          } else {
            9
          }
        })
      })
      for k in 0..<3 {
        for i in 0..<3 {
          for j in 0..<3 {
            dist[i][j] = dist[i][j].min(dist[i][k] + dist[k][j])
          }
        }
      }
      let mut nodes = 0
      let mut edges = 0
      let mut traps = 0
      let mut trap_len = 9
      let mut goal_len = 9
      let can_finish = fn(i : Int32) {
        [0, 1, 2].any(j => is_goal(j) && dist[i][j] < 9)
      }
      for i in 0..<3 {
        if dist[0][i] == 9 {
          continue
        }
        nodes += 1
        if is_goal(i) {
          goal_len = goal_len.min(dist[0][i])
        } else {
          edges += successors(i).length()
        }
        if !can_finish(i) {
          traps += 1
          trap_len = trap_len.min(dist[0][i])
        }
      }
      guard @reachability.inspect(0, successors~, is_goal~) is Ok(r) else {
        fail("unexpected limit")
      }
      assert_true(
        r.state_count == nodes &&
        r.transition_count == edges &&
        r.trapped_count == traps,
      )
      for
        (found, length, target_goal) in [
          (r.solution, goal_len, true),
          (r.counterexample, trap_len, false),
        ] {
        match found {
          None => assert_eq(length, 9)
          Some(path) => {
            assert_eq(path.actions.length(), length)
            assert_eq(path.states.length(), length + 1)
            assert_eq(path.states[0], 0)
            for i, action in path.actions {
              assert_eq(action, path.states[i + 1])
              assert_true(
                !is_goal(path.states[i]) && has_edge(path.states[i], action),
              )
            }
            let end = path.states[length]
            assert_true(
              if target_goal {
                is_goal(end)
              } else {
                !can_finish(end)
              },
            )
          }
        }
      }
    }
  }
}

///|
test "lazy expansion stops at the edge budget even for an endless successor stream" {
  let mut observed = 0
  let result = @reachability.inspect_iter(
    0,
    successors=_ => {
      Iter::repeat(0).map(s => {
        observed += 1
        ("loop", s)
      })
    },
    is_goal=_ => false,
    max_transitions=3,
  )
  assert_true(result is Err(TransitionLimit(3)))
  assert_eq(observed, 4)
}
