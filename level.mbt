///|
priv struct Board {
  width : Int32
  height : Int32
  cells : Array[Char]
  bits : Array[Int32]
  start : Int32
}

///|
#derive(Eq, Hash, ToJson)
priv struct Position {
  cell : Int32
  keys : Int32
  used : Int32
}

///|
priv suberror LevelError {
  Invalid(String)
}

///|
fn read_board(source : String) -> Board raise LevelError {
  guard source.length() <= 2048 else {
    raise Invalid("地图文本过长，最多 16 行 × 16 列。")
  }
  let lines = source
    .trim()
    .split("\n")
    .map(line => line.trim_end().to_owned())
    .collect()
  guard lines.length() > 0 && lines.length() <= 16 else {
    raise Invalid("地图高度必须在 1 至 16 格之间。")
  }
  let width = lines[0].length()
  guard width > 0 && width <= 16 else {
    raise Invalid("地图宽度必须在 1 至 16 格之间。")
  }
  let cells : Array[Char] = []
  let bits : Array[Int32] = []
  let mut start = -1
  let mut exits = 0
  let mut items = 0
  for row, line in lines {
    guard line.length() == width else {
      raise Invalid("第 \{row + 1} 行的宽度与第一行不同。")
    }
    for ch in line {
      let mut bit = 0
      match ch {
        'S' => {
          guard start == -1 else {
            raise Invalid("地图只能有一个起点 S。")
          }
          start = cells.length()
        }
        'E' => exits += 1
        'K' | 'D' | 'C' | 'B' => {
          guard items < 16 else {
            raise Invalid("钥匙、门和宝箱合计最多 16 个。")
          }
          bit = 1 << items
          items += 1
        }
        '#' | '.' => ()
        _ => raise Invalid("第 \{row + 1} 行有未知符号：\{ch}。")
      }
      cells.push(ch)
      bits.push(bit)
    }
  }
  guard start >= 0 && exits > 0 else {
    raise Invalid("地图需要一个起点 S 和至少一个出口 E。")
  }
  { width, height: lines.length(), cells, bits, start, }
}

///|
fn initial(board : Board) -> Position {
  { cell: board.start, keys: 0, used: 0, }
}

// Exits terminate play. Each key, lock or chest changes state only once.

///|
fn advance(board : Board, p : Position, direction : Char) -> Position? {
  if board.cells[p.cell] == 'E' {
    return None
  }
  let x = p.cell % board.width
  let y = p.cell / board.width
  let cell = match direction {
    'U' if y > 0 => p.cell - board.width
    'R' if x + 1 < board.width => p.cell + 1
    'D' if y + 1 < board.height => p.cell + board.width
    'L' if x > 0 => p.cell - 1
    _ => return None
  }
  let tile = board.cells[cell]
  if tile == '#' {
    return None
  }
  let bit = board.bits[cell]
  if bit == 0 || (p.used & bit) != 0 {
    return Some({ ..p, cell, })
  }
  let keys = match tile {
    'K' => p.keys + 1
    'D' | 'C' | 'B' => {
      if p.keys == 0 {
        return None
      }
      if tile == 'B' {
        p.keys
      } else {
        p.keys - 1
      }
    }
    _ => p.keys
  }
  Some({ cell, keys, used: p.used | bit, })
}
