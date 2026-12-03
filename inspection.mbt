///|
/// A complete analysis, a malformed map, or an exhausted state budget.
pub(all) enum Inspection {
  Complete(Report)
  InvalidLevel(String)
  SearchLimit(Int32)
}

///|
/// Stable JSON interface used by the browser, CLI and CI integrations.
pub fn analyze(source : String) -> String {
  match inspect_level(source) {
    Complete(report) => @json.ToJson::to_json(report).stringify()
    InvalidLevel(detail) => message("invalid", detail)
    SearchLimit(budget) =>
      message(
        "limit",
        "状态超过 \{budget} 个，无法完成证明。请减少物件或缩小地图。",
      )
  }
}
