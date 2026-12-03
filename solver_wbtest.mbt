///|
test "choice, repair and sealed exit" {
  for pair in [("C.SKDE", "risk"), ("EBSK.", "safe"), ("SDE", "impossible")] {
    let value = @json.parse(analyze(pair.0))
    assert_true(value is { "status": String(s), .. } && s == pair.1)
  }
}

///|
test "a chest before a locked exit" {
  let text = "C.KSDE"
  let result = @json.parse(analyze(text))
  assert_true(
    result
    is {
      "witness": { "moves": String("LLL"), .. },
      "solution": { "moves": String("LRRR"), .. },
      ..
    },
  )
}

///|
test "locked objects reject an empty inventory and pickups are single-use" {
  let board = read_board("SKCD.E")
  let start = initial(board)
  let key = advance(board, start, 'R').unwrap()
  let spent = advance(board, key, 'R').unwrap()
  let revisit = advance(board, spent, 'L').unwrap()
  assert_eq(revisit.keys, 0)
  assert_true(advance(board, spent, 'R') is None)
  assert_eq(advance(board, revisit, 'R').unwrap().keys, 0)
}

///|
test "exits end play and map edges never wrap" {
  assert_true(
    @json.parse(walk("SE\n..", "RD")) is { "status": String("blocked"), .. },
  )
  assert_true(
    @json.parse(walk(".S\nE.", "R")) is { "status": String("blocked"), .. },
  )
}

///|
test "winning cycles count as safe" {
  assert_true(
    @json.parse(analyze("S..\n..E"))
    is { "status": String("safe"), "trapped": Number(0, ..), .. },
  )
}

///|
test "invalid input and incomplete search cannot return a safety verdict" {
  for
    bad in [
      "", "SS.E", "S", "SE\n...", "S?E", "SKKKKKKKKKKKKKKK\nKK.............E",
    ] {
    assert_true(
      @json.parse(analyze(bad)) is { "status": String("invalid"), .. },
    )
  }
  assert_true(
    @json.parse(solve(read_board("S.E"), 2))
    is { "status": String("limit"), .. },
  )
}

///|
test "several exits and CRLF input" {
  assert_true(
    @json.parse(analyze("E.S\r\n.#E\r\n"))
    is { "solution": { "moves": String("D"), .. }, .. },
  )
}
