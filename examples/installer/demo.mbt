///|
fn Action::button(self : Action) -> (Char, String) {
  match self {
    ChooseCustom => ('c', "自定义安装")
    ChooseQuick => ('q', "快速安装")
    Back => ('b', "返回")
    SaveSettings => ('s', "保存配置")
    SkipSettings => ('k', "跳过配置")
    Install => ('i', "开始安装")
    OpenHelp => ('h', "查看帮助")
    CloseHelp => ('r', "回到确认页")
  }
}

///|
fn Page::display(self : Page) -> (String, String) {
  match self {
    Choose(..) =>
      (
        "选择安装方式", "快速安装使用默认设置；自定义安装允许指定路径。",
      )
    Custom =>
      (
        "自定义配置", "可以保存安装路径，也可以返回重选安装方式。",
      )
    Quick(..) =>
      (
        "快速配置", "可以使用默认值跳过配置，也可以手动保存设置。",
      )
    Review(ready=true) =>
      ("确认安装", "配置校验通过，可以开始安装。")
    Review(ready=false) =>
      (
        "确认安装", "路径校验仍在等待自定义配置。只剩帮助按钮可用。",
      )
    Help(..) => ("安装帮助", "查看帮助后可以回到确认页。")
    Installed => ("安装完成", "已抵达这个流程的目标状态。")
  }
}

///|
fn path_json(trace : @reachability.Trace[Page, Action]?) -> Json {
  guard trace is Some(path) else { return Json::null() }
  let codes = path.actions.map(a => a.button().0)
  let labels = path.actions.map(a => a.button().1)
  return {
    "codes": @json.ToJson::to_json(String::from_array(codes)),
    "labels": @json.ToJson::to_json(labels),
  }
}

///|
/// Browser adapter. The same transitions drive manual navigation and diagnostics.
pub fn diagnose(repaired : Bool) -> String {
  let analysis = @reachability.inspect(
    initial(),
    successors=p => successors(p, repaired~),
    is_goal~,
  )
  guard analysis is Ok(r) else { return "null" }
  let data : Json = {
    "states": @json.ToJson::to_json(r.state_count),
    "trapped": @json.ToJson::to_json(r.trapped_count),
    "counterexample": path_json(r.counterexample),
    "solution": path_json(r.solution),
  }
  data.stringify()
}

///|
pub fn replay(repaired : Bool, moves : String) -> String {
  let mut page = initial()
  let labels : Array[String] = []
  for symbol in moves {
    let options = successors(page, repaired~)
    guard options.iter().find_first(pair => pair.0.button().0 == symbol)
      is Some((action, next)) else {
      return "null"
    }
    page = next
    labels.push(action.button().1)
  }
  let (title, description) = page.display()
  let options : Array[Json] = successors(page, repaired~).map(pair => {
    let (code, label) = pair.0.button()
    {
      "code": @json.ToJson::to_json(String::from_array([code])),
      "label": @json.ToJson::to_json(label),
    }
  })
  let data : Json = {
    "page": @json.ToJson::to_json(title),
    "description": @json.ToJson::to_json(description),
    "history": @json.ToJson::to_json(labels),
    "choices": Json::array(options),
  }
  data.stringify()
}
