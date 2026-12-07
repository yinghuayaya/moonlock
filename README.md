# Moonlock · MoonBit 工作流版本回归测试库

**审批策略升级后，哪些以前能完成的操作开始让用户卡死？** 将旧版和新版规则交给 Moonlock，可以得到最短的共同操作序列、两边的状态轨迹，以及旧版原本可走的完成路线。模型允许同一操作有多个结果。单版本可达性断言也可继续在 `moon test` 中使用。

[工作流版本对比](https://yinghuayaya.github.io/moonlock/diff.html) · [与 MoonCTL 的同模实验](https://github.com/yinghuayaya/moonlock/blob/v0.4.0/COMPARISON.md) · [关卡编辑器](https://yinghuayaya.github.io/moonlock/) · [交互式安装向导](https://yinghuayaya.github.io/moonlock/installer.html) · [审批流程检查](https://yinghuayaya.github.io/moonlock/workflow.html) · [公开 API](reachability/pkg.generated.mbti) · [测试代码](reachability/search_test.mbt)

## 比较一次规则变更

v0.4.0 增加工作流版本回归检查。给出变更前后的两份 JSON，Moonlock 自动找到两版都能执行、但新版失去完成路线的最短操作序列，并给出两侧状态轨迹及旧版的完成路线。

以审批规则为例，旧版和新版都报告 5 个可达状态、1 个卡死状态，最短反例都是“暂挂”。比较版本后得到另一条路线“提交 → 加急复核”：旧版还有评审人，可继续执行“通过”，新版进入无人处理的队列。下列命令按预期以 1 退出。把第二个参数换成同一份旧版文件则以 0 退出。

```sh
node scripts/diff-flow.mjs docs/models/review-before.json docs/models/review-after.json
```

MoonBit 调用方可导入 `yinghuayaya/moonlock/workflowdiff`，使用 `compare(baseline_json, candidate_json)`。它返回 `regression`、`no_regression`、`invalid` 或 `limit`。单模型可完成性与最短反例同样可由 MoonCTL 检查。两版模型、MoonCTL 真实运行结果和差分的适用边界见[同模对照实验](https://github.com/yinghuayaya/moonlock/blob/v0.4.0/COMPARISON.md)。[在线比较两个版本](https://yinghuayaya.github.io/moonlock/diff.html)

## 把检查放进你的测试

在调用包的 `moon.pkg` 加入以下导入。

```moonbit
import { "yinghuayaya/moonlock/reachability" } for "test"
```

若在正式代码中调用 `inspect`，省略 `for "test"` 即可。下面是一个完整测试。允许用户无限次重试，但每次重试之后仍能完成。

```moonbit
test "重试后仍然可以完成" {
  @reachability.assert_finishable(
    0,
    successors=fn(step) {
      match step {
        0 => [("继续", 1)]
        1 => [("重试", 0), ("完成", 2)]
        _ => []
      }
    },
    is_goal=step => step == 2,
  )
}
```

若给步骤 1 再加一个操作 `("跳过配置", 3)`，状态 3 没有出路，断言会失败并给出 `["继续", "跳过配置"]`。实际代码可直接用自己的枚举、结构体和状态转移函数。状态需要实现 `Hash + Eq`；断言还要求操作实现 `Debug`，便于在测试输出中显示操作。

## 安装 v0.4.0

在自己模块的目录执行 `moon add yinghuayaya/moonlock@0.4.0`，然后使用上面的包导入与测试。[Mooncakes 模块](https://mooncakes.io/docs/yinghuayaya/moonlock@0.4.0) 提供版本与公开接口。

需要离线工作区时也可以使用 GitHub 上的固定版本。在一个父目录下放置自己的模块 `myapp/` 与本库：

```sh
git clone --branch v0.4.0 --depth 1 https://github.com/yinghuayaya/moonlock.git
moon work init myapp moonlock
```

在 `myapp/moon.mod` 的模块依赖中加入 `import { "yinghuayaya/moonlock@0.4.0" }`，在调用包的 `moon.pkg` 导入 `yinghuayaya/moonlock/reachability`，然后在父目录运行 `moon test`。已有 `moon.work` 时用 `moon work use` 加入成员。也可以从 [GitHub Release](https://github.com/yinghuayaya/moonlock/releases/tag/v0.4.0) 下载 MoonBit 模块压缩包，解压到 `moonlock/`，按同样方式接入。已安装工具链后，工作区方式可以离线运行。

## 三个可运行的使用场景

| 模型 | 如何复现 | 实际检查结果 |
| --- | --- | --- |
| [钥匙关卡](https://yinghuayaya.github.io/moonlock/) | 先花掉唯一的钥匙开宝箱，出口的锁门永远打不开 | 默认图 108 个可达状态，31 个卡死，最短反例 10 步。改成补给箱后 0 个卡死 |
| [安装向导](https://yinghuayaya.github.io/moonlock/installer.html) | 自定义安装 → 返回 → 快速安装 → 跳过配置。此时用户只能在确认页与帮助页之间来回切换 | 10 个可达状态，2 个卡死。切换模式时清除过期的配置要求，7 个可达状态全部能完成 |
| [申请审批](https://yinghuayaya.github.io/moonlock/workflow.html) | 流程维护者检查退回修改后的申请能否再次审批。依次提交、退回修改、重新提交后，申请丢失评审人，只能添加备注 | 错误模型 5 个可达状态，2 个卡死。最短反例停在第 2 步「退回修改」，此时后续所有操作都无法通向通过；[修复模型](https://github.com/yinghuayaya/moonlock/blob/main/docs/models/approval-fixed.json)将重新提交的申请交回评审，4 个可达状态都能完成 |

在仓库根目录运行 `node scripts/check-flow.mjs docs/models/approval.json` 可查看审批反例的状态和操作序列，进程退出码为 1。改用 `approval-fixed.json` 后退出码为 0。[命令行回归测试](scripts/verify-flow.mjs)对照两份模型逐步重放报告中的路线。

向导可以手动操作、逐步回放和切换修复规则。它的状态是页面与校验标志，操作是按钮事件。关卡的状态是位置、钥匙与已使用物件，操作是移动。这三个调用方都使用同一个泛型搜索。审批流程使用状态名称与有序的操作列表。可分别查看[关卡适配代码](solver.mbt)、[向导转移规则](examples/installer/model.mbt)和[向导回归测试](examples/installer/installer_test.mbt)。

## 结果、边界和复杂度

- `inspect` 返回 `Ok(report)` 或 `Err(limit)`。报告含可达状态数、已枚举转移数、卡死状态数、最短完成路线和最短反例。每条路线同时保留操作和状态，便于逐步重放。
- `report.verdict()` 区分 `AllCanFinish`（每个可达状态仍有完成路线）、`CanGetStuck`（一部分走法会卡死）和 `CannotFinish`（起点就无解）。起点即目标或起点就无解时，相应路线长度为零，仍包含起始状态。
- 规则变更后可用 `validate_trace` 检查保存的见证路线是否仍可重放。遇到失效的转移会返回最早的操作下标。
- 第一次抵达任一目标就结束本次执行。遇到循环时，只要循环中的每个状态都还有出路，就通过检查。结论只覆盖调用方描述的操作和状态。所有会影响后继行为的信息都应纳入状态相等性判断；用作哈希键的状态应保持不可变。
- 路线以操作数计长。等长时按 `successors` 给出的顺序选取。默认上限为 40,000 个状态、160,000 条边，可以用 `max_states`、`max_transitions` 覆盖。超出上限会返回明确的未完成结果，测试断言也会失败。后继数量大时可用 `inspect_iter` 按需枚举，超过边数预算时停止读取。
- 正向广度优先搜索记录首次发现的前驱，再从所有可达目标沿反向边标记仍可完成的状态。在状态哈希及比较为常数开销时，图遍历的时间与空间均为 O(V + E)。状态数可能随独立变量数量呈指数增长。

## 运行与验证

已验证的本地编译器为 MoonBit `v1.0.0-rc1+3c0520448`。运行网页与脚本需要 Node.js 22 或更高版本。

```sh
moon test
moon test --target js
node scripts/build.mjs
node scripts/verify-demo.mjs
npm start
```

打开终端显示的地址即可运行关卡、安装向导和审批流程检查。已有的地图文本、`inspect_level`、浏览器的 `analyze` / `walk` 和命令行入口保持兼容。地图符号和编辑说明见[关卡使用手册](GAME.md)。

测试涵盖全部 512 张三节点有向图及其 8 种目标集合，共 4,096 组模型。独立的 Floyd–Warshall 算法核对精确状态数、转移数、卡死数和最短路径长度；每条返回路线还会检查动作与端点。另有 216 张自动生成的钥匙地图与游戏专用参考实现交叉验证。所有输入都可以自行生成。

规模验证可运行 `node scripts/check-scale.mjs`。脚本用独立的拓扑计数核对 40,000 状态的长链、12,000 个分支的汇合图、没有出口的环，以及刚好达到或超过搜索预算的模型。每组预热一次，输出五次测量的中位耗时，计入模型解析、搜索和报告序列化。CI 用 `--verify` 校验结论与精确计数，不设机器相关的耗时门槛。

## 许可与上游归属

Moonlock 的原创源码采用 [MIT 许可证](LICENSE)。开发过程使用 AI 辅助实现、测试和文档编写。

浏览器演示分发的 `docs/engine.mjs` 含有 `moonbitlang/core` 的编译代码，包括 JSON 序列化与 Eisel-Lemire 数值转换。v0.4.0 使用 `moonc v1.0.0-rc1+3c0520448` 构建。仓库随引擎提供该版标准库的 Apache-2.0 全文和完整 NOTICE，其中包括 Go Authors 的署名与 BSD 条款。[随附 LICENSE](https://github.com/yinghuayaya/moonlock/blob/v0.4.0/docs/licenses/moonbit-core/LICENSE) · [随附 NOTICE](https://github.com/yinghuayaya/moonlock/blob/v0.4.0/docs/licenses/moonbit-core/NOTICE) · [对应上游版本](https://github.com/moonbitlang/core/tree/ab4083fb3a897ff1cc7f820fcad7429cf77fda95)

构建脚本将这些文本连同项目 MIT 许可、编译器嵌入片段的 MIT 许可一起写入引擎开头。单独下载 JS 也能取得全文。CI 校验提交的引擎和重新生成的引擎，核对上游原件的 SHA-256。三个在线演示都可打开[许可与归属页面](https://yinghuayaya.github.io/moonlock/licenses.html)。
