///|
#derive(ToJson)
priv struct Route {
  moves : String
  frames : Array[Position]
}

///|
#derive(ToJson)
priv struct Report {
  status : String
  states : Int32
  trapped : Int32
  witness : Route
  solution : Route
}

// Parent indices refer to first discoveries, so each reconstructed route is shortest.

///|
fn route(
  states : Array[Position],
  parents : Array[Int32],
  steps : Array[Char],
  id : Int32,
) -> Route {
  let frames = []
  let chars : Array[Char] = []
  let mut cursor = id
  while cursor >= 0 {
    frames.push(states[cursor])
    if parents[cursor] >= 0 {
      chars.push(steps[cursor])
    }
    cursor = parents[cursor]
  }
  frames.rev_in_place()
  chars.rev_in_place()
  { moves: String::from_array(chars), frames, }
}

///|
fn message(status : String, detail : String) -> String {
  let value : Json = {
    "status": Json::string(status),
    "message": Json::string(detail),
  }
  value.stringify()
}

///|
fn solve(board : Board, budget : Int32) -> String {
  let start = initial(board)
  let states = [start]
  let parents = [-1]
  let steps = ['.']
  let predecessors : Array[Array[Int32]] = [[]]
  let ids : Map[Position, Int32] = Map([])
  ids[start] = 0
  let winners : Array[Int32] = []
  let mut index = 0
  while index < states.length() {
    let here = states[index]
    if board.cells[here.cell] == 'E' {
      winners.push(index)
    }
    for dir in ['U', 'R', 'D', 'L'] {
      if advance(board, here, dir) is Some(next) {
        let dest = match ids.get(next) {
          Some(id) => id
          None => {
            if states.length() >= budget {
              return message(
                "limit",
                "状态超过 \{budget} 个，无法完成证明。请减少物件或缩小地图。",
              )
            }
            let id = states.length()
            ids[next] = id
            states.push(next)
            parents.push(index)
            steps.push(dir)
            predecessors.push([])
            id
          }
        }
        predecessors[dest].push(index)
      }
    }
    index += 1
  }
  let win_id = if winners.is_empty() { -1 } else { winners[0] }
  let can_win = Array::make(states.length(), false)
  for id in winners {
    can_win[id] = true
  }
  let mut i = 0
  while i < winners.length() {
    for parent in predecessors[winners[i]] {
      if !can_win[parent] {
        can_win[parent] = true
        winners.push(parent)
      }
    }
    i += 1
  }
  let mut trapped = 0
  let mut first_trap = -1
  for id, winning in can_win {
    if !winning {
      trapped += 1
      if first_trap == -1 {
        first_trap = id
      }
    }
  }
  let status = if win_id == -1 {
    "impossible"
  } else if trapped > 0 {
    "risk"
  } else {
    "safe"
  }
  let report : Report = {
    status,
    states: states.length(),
    trapped,
    witness: route(states, parents, steps, first_trap),
    solution: route(states, parents, steps, win_id),
  }
  @json.ToJson::to_json(report).stringify()
}

///|
/// Analyze a rectangular ASCII level and return a JSON verdict with shortest routes.
pub fn analyze(source : String) -> String {
  let board = read_board(source) catch {
    Invalid(detail) => return message("invalid", detail)
  }
  solve(board, 40000)
}

///|
/// Replay a path with exactly the same movement rules used by the search.
pub fn walk(source : String, moves : String) -> String {
  let board = read_board(source) catch {
    Invalid(detail) => return message("invalid", detail)
  }
  let mut p = initial(board)
  let frames = [p]
  for dir in moves {
    match advance(board, p, dir) {
      Some(next) => {
        p = next
        frames.push(p)
      }
      None =>
        return message("blocked", "第 \{frames.length()} 步无法移动。")
    }
  }
  let path : Route = { moves, frames, }
  @json.ToJson::to_json(path).stringify()
}
