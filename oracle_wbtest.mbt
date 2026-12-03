// Test-only reference model: store the *remaining* tiles as a literal map and
// search forwards for an exit separately from each reachable position.

///|
#derive(Eq, Hash)
priv struct RefState {
  at : Int32
  keys : Int32
  grid : String
}

///|
fn ref_follow(state : RefState, width : Int32, dir : Char) -> RefState? {
  let tiles = state.grid.to_array()
  if tiles[state.at] == 'E' {
    return None
  }
  let next = match dir {
    'U' => state.at - width
    'D' => state.at + width
    'L' if state.at % width != 0 => state.at - 1
    'R' if state.at % width != width - 1 => state.at + 1
    _ => return None
  }
  if next < 0 || next >= tiles.length() {
    return None
  }
  let mut keys = state.keys
  match tiles[next] {
    '#' => return None
    'K' => {
      keys += 1
      tiles[next] = '.'
    }
    'C' | 'D' | 'B' => {
      if keys < 1 {
        return None
      }
      if tiles[next] != 'B' {
        keys -= 1
      }
      tiles[next] = '.'
    }
    _ => ()
  }
  Some({ at: next, keys, grid: String::from_array(tiles), })
}

///|
fn ref_distances(start : RefState, width : Int32) -> Map[RefState, Int32] {
  let distance : Map[RefState, Int32] = Map([])
  distance[start] = 0
  let queue = [start]
  let mut head = 0
  while head < queue.length() {
    let state = queue[head]
    head += 1
    for direction in ['D', 'L', 'R', 'U'] {
      if ref_follow(state, width, direction) is Some(next) &&
        !distance.contains(next) {
        distance[next] = distance[state] + 1
        queue.push(next)
      }
    }
  }
  distance
}

///|
test "216 generated levels agree with independent forward searches and replay" {
  let tiles = ['.', '#', 'K', 'C', 'B', 'D']
  for a in tiles {
    for b in tiles {
      for c in tiles {
        let source = "S\{a}\{b}\n.\{c}E"
        let start : RefState = { at: 0, keys: 0, grid: "S\{a}\{b}.\{c}E", }
        let states = ref_distances(start, 3)
        let mut trapped = 0
        let mut shortest_trap = -1
        let mut shortest_win = -1
        for s, distance in states {
          if s.at == 5 && (shortest_win < 0 || distance < shortest_win) {
            shortest_win = distance
          }
          let reaches_exit = ref_distances(s, 3).keys().any(x => x.at == 5)
          if !reaches_exit {
            trapped += 1
            if shortest_trap < 0 || distance < shortest_trap {
              shortest_trap = distance
            }
          }
        }
        let report = @json.parse(analyze(source))
        let expected = if shortest_win < 0 {
          "impossible"
        } else if trapped > 0 {
          "risk"
        } else {
          "safe"
        }
        guard report
          is {
            "status": String(status),
            "states": Number(count, ..),
            "trapped": Number(dead, ..),
            "solution": {
              "moves": String(win),
              "frames": Array(win_frames),
              ..
            },
            "witness": {
              "moves": String(trap),
              "frames": Array(trap_frames),
              ..
            },
            ..
          } else {
          fail("invalid report")
        }
        assert_eq(status, expected)
        assert_eq(count.to_int(), states.length())
        assert_eq(dead.to_int(), trapped)
        for
          (moves, frames, length) in [
            (win, win_frames, shortest_win),
            (trap, trap_frames, shortest_trap),
          ] {
          assert_eq(frames.length(), length + 1)
          if length < 0 {
            continue
          }
          assert_eq(moves.length(), length)
          assert_true(
            @json.parse(walk(source, moves)) is { "frames": Array(replay), .. } &&
            replay == frames,
          )
          let mut last = start
          for dir in moves {
            last = ref_follow(last, 3, dir).unwrap()
          }
          if moves == win && shortest_win >= 0 {
            assert_eq(last.at, 5)
          } else {
            assert_false(ref_distances(last, 3).keys().any(x => x.at == 5))
          }
        }
      }
    }
  }
}
