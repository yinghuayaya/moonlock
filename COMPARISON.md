# 用同一审批模型比较 MoonCTL 和 Moonlock

Moonlock v0.4.0 的立项目标是检查**工作流版本升级带来的可完成性回归**。维护者已有一批已知卡点，希望在合并规则变更时，知道哪个原来可以完成的操作序列在新版会卡死。单版本探索、可完成性判定、最短反例均是 MoonCTL 已有能力。

## 可复现实验

运行环境为 Node.js 22 和 `moonc v1.0.0-rc1+3c0520448`。在仓库根目录运行以下命令。第一个命令首次运行需要联网获取固定版本的 MoonCTL。

```sh
node scripts/compare-moonctl.mjs
node scripts/diff-flow.mjs docs/models/review-before.json docs/models/review-after.json
node scripts/diff-flow.mjs docs/models/review-before.json docs/models/review-before.json
```

第一条命令在隔离模块中实际调用 `length-super/moonctl@0.2.0`，与已编译的 Moonlock 读取同一批 JSON，再逐项核对结果。第二条输出回归报告并以 1 退出。第三条模拟撤回变更，以 0 退出。输入错误或搜索超出预算时退出码为 2。[MoonCTL 公开 API](https://github.com/length-super/moonctl/blob/46a942d9f1b9ff424b35e725aee8f1c4e1c992ea/pkg.generated.mbti) · [实验记录](scripts/moonctl-comparison/RESULTS.md) · [实验脚本](scripts/compare-moonctl.mjs) · [可编辑的浏览器演示](https://yinghuayaya.github.io/moonlock/diff.html)

### 先核对单版本结论

对照适配器只枚举起点可达的状态，保留动作和边的顺序，到达目标即停止。它把目标标记为 `goal` 并将显式图交给 MoonCTL。死端的隐式自循环不改变这里两个公式的真假。表中转移数指输入模型的可达显式边。这里只比较这两个性质和这些输入上的见证。

| 同一份输入 | MoonCTL：起点 EF goal / AG (EF goal) | Moonlock 单版本 | 可达 / 卡死状态 | 两者给出的最短卡死路径 |
| --- | --- | --- | --- | --- |
| [退回后丢失评审人](docs/models/approval.json) | 真 / 假 | risk | 5 / 2 | 提交 → 退回修改 |
| [修复后](docs/models/approval-fixed.json) | 真 / 真 | safe | 4 / 0 | 无 |
| [加急复核变更前](docs/models/review-before.json) | 真 / 假 | risk | 5 / 1 | 暂挂 |
| [加急复核变更后](docs/models/review-after.json) | 真 / 假 | risk | 5 / 1 | 暂挂 |

### 再检查同一操作在两版中的后果

后两份 JSON 只改动一条转移的目的地。两版均有 7 条可达转移。对于上述两个公式，逐状态的真假也相同。旧版就有“暂挂”这个已知卡点，查看两次单版报告的第一条反例只会再次看到它。

| 共同操作 | 旧版状态 | 新版状态 |
| --- | --- | --- |
| 起点 | 草稿 | 草稿 |
| 提交 | 待分派 | 待分派 |
| 加急复核 | 待评审 | 无人处理 |

Moonlock 自动给出最短的两步回归见证。旧版此时还可以执行“通过”抵达目标，新版只剩“添加备注”的自循环。仅调整“加急复核”的目标即可消除本次回归，旧有“暂挂”仍会卡死。开发者可以把版本对比直接用作 CI 条件，避免因旧缺陷一直阻塞合并，也避免因两版总数相同而放过新增缺陷。

## 复用范围及边界

MoonCTL 在本项目中作为独立的单版本对照工具，只在实验模块中依赖，浏览器发布物不链接该模块。MoonCTL 用户也可以构造两版组合模型、标记退化状态，再用 CTL 寻找见证。Moonlock 提供的是已经实现并测试的动作对齐、组合状态搜索、双侧轨迹重放和 CI 退出码，调用方只需交付两份工作流。

比较使用两版都能执行的动作序列，状态可以改名。若一个动作可能产生多种结果，旧版所有可能落点都仍有完成路线、而新版至少一个落点失去完成路线时才报告回归。它不覆盖新增或删除动作本身，也不证明每一种执行都会最终完成。算法先为每版建立反向可达索引，再按动作广度优先搜索“旧版可能状态集合、新版具体状态”的组合。非确定模型的状态集合数最坏可呈指数增长，超出预算返回未完成。[实现与测试](workflowdiff/) · [独立小模型验证](scripts/verify-workflow-diff.mjs)
