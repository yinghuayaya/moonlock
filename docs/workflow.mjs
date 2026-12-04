import { inspectWorkflow } from "./engine.mjs";

const find = (id) => document.getElementById(id);
const model = find("model");
const preset = find("preset");
const check = find("check");
const paths = find("paths");

function clear(summary, detail = "") {
  find("summary").textContent = summary;
  find("counts").textContent = detail;
  paths.replaceChildren();
  paths.hidden = true;
}

function showPath(label, path) {
  if (!path) return;
  const heading = document.createElement("h3");
  heading.textContent = label;
  const list = document.createElement("ol");
  list.className = "flow-path";
  list.start = 0;
  for (const [index, state] of path.states.entries()) {
    const item = document.createElement("li");
    item.textContent = (index === 0 ? "起点" : path.actions[index - 1]) + " → " + state;
    list.append(item);
  }
  paths.append(heading, list);
  paths.hidden = false;
}

function analyze() {
  const report = JSON.parse(inspectWorkflow(model.value));
  if (report.status === "invalid" || report.status === "limit") {
    clear(report.status === "invalid" ? "模型格式有误" : "超出搜索上限", report.error);
    return;
  }
  const titles = { safe: "每个可达状态都能完成", risk: "有操作会让目标不可达", impossible: "从起点无法完成" };
  clear(titles[report.status], report.states + " 个可达状态 · " + report.transitions + " 条转移 · " + report.trapped + " 个卡死状态");
  showPath("最短反例", report.counterexample);
  showPath("最短完成路线", report.solution);
}

let revision = 0;
async function loadPreset() {
  const request = ++revision;
  clear("正在读取示例…");
  model.value = "";
  check.disabled = true;
  try {
    const response = await fetch("./models/" + preset.value + ".json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const source = await response.text();
    if (request !== revision) return;
    model.value = source;
    analyze();
  } catch (error) {
    if (request === revision) clear("示例读取失败", error.message);
  } finally {
    if (request === revision) check.disabled = false;
  }
}

model.addEventListener("input", () => {
  revision++;
  check.disabled = false;
  preset.selectedIndex = -1;
  clear("模型已编辑，请重新检查");
});
preset.addEventListener("change", loadPreset);
check.addEventListener("click", analyze);
loadPreset();
