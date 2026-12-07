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

///|
#export_name("inspectInstaller")
pub fn inspect_installer(repaired : Bool) -> String {
  @installer.diagnose(repaired)
}

///|
#export_name("replayInstaller")
pub fn replay_installer(repaired : Bool, moves : String) -> String {
  @installer.replay(repaired, moves)
}

///|
#export_name("inspectWorkflow")
pub fn inspect_workflow(source : String) -> String {
  @workflow.analyze(source).stringify()
}

///|
#export_name("compareWorkflows")
pub fn compare_workflows(baseline : String, candidate : String) -> String {
  @workflowdiff.compare(baseline, candidate).stringify()
}
