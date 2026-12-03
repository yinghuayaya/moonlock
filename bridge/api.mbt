///|
#export_name("analyze")
pub fn analyze(source : String) -> String {
  @moonlock.analyze(source)
}

///|
#export_name("walk")
pub fn walk(source : String, moves : String) -> String {
  @moonlock.walk(source, moves)
}
