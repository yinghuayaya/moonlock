///|
#derive(ToJson)
pub struct Route {
  moves : String
  frames : Array[Position]
}

///|
#derive(ToJson)
pub struct Report {
  status : String
  states : Int32
  trapped : Int32
  witness : Route
  solution : Route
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
fn solve(board : Board, budget : Int32) -> Inspection {
  let result = @reachability.inspect(
    initial(board),
    successors=fn(p) {
      let moves = []
      for dir in ['U', 'R', 'D', 'L'] {
        if advance(board, p, dir) is Some(next) {
          moves.push((dir, next))
        }
      }
      moves
    },
    is_goal=p => board.cells[p.cell] == 'E',
    max_states=budget,
  )
  match result {
    Err(_) => SearchLimit(budget)
    Ok(r) => {
      let status = match r.verdict() {
        AllCanFinish => "safe"
        CanGetStuck => "risk"
        CannotFinish => "impossible"
      }
      Complete({
        status,
        states: r.state_count,
        trapped: r.trapped_count,
        witness: level_route(r.counterexample),
        solution: level_route(r.solution),
      })
    }
  }
}

///|
fn level_route(path : @reachability.Trace[Position, Char]?) -> Route {
  match path {
    None => { moves: "", frames: [], }
    Some(t) => { moves: String::from_array(t.actions), frames: t.states, }
  }
}

///|
/// Analyze an ASCII level and return its typed verdict and shortest routes.
pub fn inspect_level(source : String) -> Inspection {
  let board = read_board(source) catch {
    Invalid(detail) => return InvalidLevel(detail)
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
