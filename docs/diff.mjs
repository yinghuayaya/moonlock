import { compareWorkflows } from "./engine.mjs";

const field = id => document.getElementById(id);
const before = field("before");
const after = field("after");
const verdict = field("verdict");
const evidence = field("evidence");
const compare = field("compare");
const restore = field("restore");

function line(label, value) {
  const row = document.createElement("p");
  const title = document.createElement("strong");
  title.textContent = label + "　";
  row.append(title, value);
  evidence.append(row);
}

function analyze() {
  const text = { regression: "发现新增回归", no_regression: "共同操作中未发现新增回归",
    invalid: "请检查输入模型", limit: "超出搜索预算" };
  const report = JSON.parse(compareWorkflows(before.value, after.value));
  verdict.textContent = text[report.status];
  evidence.replaceChildren();
  if (report.error) {
    line({ baseline: "旧版", candidate: "新版", comparison: "版本对比" }[report.phase], report.error);
    return;
  }
  for (const [label, model] of [["旧版", report.baseline], ["新版", report.candidate]]) {
    line(label, model.states + " 个可达状态，" + model.trapped + " 个卡死状态，" + model.transitions + " 条转移。");
  }
  const path = report.witness;
  if (path) {
    line("最短共同操作", path.actions.join(" → ") || "起点");
    line("旧版状态", path.baseline_states.join(" → "));
    line("新版状态", path.candidate_states.join(" → "));
    line("旧版仍可完成", path.baseline_completion.actions.join(" → ") || "已经到达目标");
  }
}

async function init() {
  const files = ["review-before", "review-after"];
  before.disabled = after.disabled = true;
  try {
    const [base, candidate] = await Promise.all(files.map(async name => {
      const res = await fetch("models/" + name + ".json");
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.text();
    }));
    before.value = base;
    after.value = candidate;
    analyze();
  } catch (error) {
    verdict.textContent = "示例载入失败，可粘贴两份 JSON 再比较";
    line("详情", error.message);
  } finally {
    before.disabled = after.disabled = compare.disabled = restore.disabled = false;
  }
}

for (const input of [before, after]) {
  input.addEventListener("input", () => {
    verdict.textContent = "规则已编辑，请重新比较";
    evidence.replaceChildren();
  });
}
compare.addEventListener("click", analyze);
restore.addEventListener("click", () => { after.value = before.value; analyze(); });
init();
