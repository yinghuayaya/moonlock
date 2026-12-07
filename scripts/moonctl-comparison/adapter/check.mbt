///|
#export_name("check")
pub fn check(source : String, property : String) -> String {
  let model = @moonctl.load_model_json(source) catch {
    err => abort("\{Repr(err)}")
  }
  let formula = @moonctl.parse(property) catch {
    err => abort("\{Repr(err)}")
  }
  @moonctl.check(model, formula).to_json().stringify()
}
