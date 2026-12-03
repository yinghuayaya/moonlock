import { inspectInstaller, replayInstaller } from "./engine.mjs";

const byId = (id) => document.getElementById(id);
let history = "";
let fixed = false;
let route;

function navigate(codes) {
  const page = JSON.parse(replayInstaller(fixed, codes));
  if (!page) return false;
  history = codes;
  byId("page-title").textContent = page.page;
  byId("page-detail").textContent = page.description;
  byId("history").textContent = ["起点", ...page.history].join(" → ");
  byId("restart").disabled = !codes;
  const buttons = page.choices.map((choice) => {
    const button = document.createElement("button");
    button.textContent = choice.label;
    button.onclick = () => navigate(codes + choice.code);
    return button;
  });
  byId("actions").replaceChildren(...buttons);
  return true;
}

function inspect() {
  const report = JSON.parse(inspectInstaller(fixed));
  const failing = report.counterexample !== null;
  route = report.counterexample ?? report.solution;
  byId("states").textContent = report.states;
  byId("trapped").textContent = report.trapped;
  byId("headline").textContent = failing
    ? "存在无法完成的流程"
    : "每个状态都能完成安装";
  byId("detail").textContent = failing
    ? "确认页与帮助页之间可以往返，但这两个状态都到不了安装完成页。"
    : "切换安装方式时清除自定义路径要求，快速安装可以使用默认值。";
  byId("route-title").textContent = failing ? "最短卡死路线" : "最短完成路线";
  byId("replay").textContent = failing ? "复现卡死" : "回放至安装完成";
  byId("route").replaceChildren(
    ...route.labels.map((label, index) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.textContent = label;
      button.onclick = () => navigate(route.codes.slice(0, index + 1));
      item.append(button);
      return item;
    }),
  );
  // Keep the longest valid prefix when switching rules at the end of a replay.
  let prefix = history;
  while (!navigate(prefix)) prefix = prefix.slice(0, -1);
}
byId("fixed").onchange = (event) => {
  fixed = event.target.checked;
  inspect();
};
byId("restart").onclick = () => navigate("");
byId("replay").onclick = () => navigate(route.codes);
inspect();
