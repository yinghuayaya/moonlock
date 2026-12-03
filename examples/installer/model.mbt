///|
#derive(Eq, Hash, Debug)
pub(all) enum Page {
  Choose(custom_path_required~ : Bool)
  Custom
  Quick(custom_path_required~ : Bool)
  Review(ready~ : Bool)
  Help(ready~ : Bool)
  Installed
}

///|
#derive(Eq, Debug)
pub(all) enum Action {
  ChooseCustom
  ChooseQuick
  Back
  SaveSettings
  SkipSettings
  Install
  OpenHelp
  CloseHelp
}

///|
pub fn initial() -> Page {
  Choose(custom_path_required=false)
}

///|
pub fn is_goal(page : Page) -> Bool {
  page is Installed
}

///|
/// The bug is a stale validation flag carried from custom into quick setup.
/// The repaired transition resets it when the user selects quick setup.
pub fn successors(page : Page, repaired~ : Bool) -> Array[(Action, Page)] {
  match page {
    Choose(custom_path_required~) =>
      [
        (ChooseCustom, Custom),
        (
          ChooseQuick,
          Quick(custom_path_required=custom_path_required && !repaired),
        ),
      ]
    Custom =>
      [
        (Back, Choose(custom_path_required=true)),
        (SaveSettings, Review(ready=true)),
      ]
    Quick(custom_path_required~) =>
      [
        (SkipSettings, Review(ready=!custom_path_required)),
        (SaveSettings, Review(ready=true)),
      ]
    Review(ready~) => {
      let actions = [(OpenHelp, Help(ready~))]
      if ready {
        actions.push((Install, Installed))
      }
      actions
    }
    Help(ready~) => [(CloseHelp, Review(ready~))]
    Installed => []
  }
}
