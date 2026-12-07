# MoonCTL 同模对照记录

## 复现

安装 Node.js 22 及 MoonBit 工具链，在仓库根目录执行以下命令。首次运行会从 Mooncakes 下载对照用依赖。

```sh
node scripts/compare-moonctl.mjs
```

脚本将 [length-super/moonctl 0.2.0](https://mooncakes.io/docs/length-super/moonctl@0.2.0) 编译为临时实验使用的 JavaScript 模块，调用其公开的 `load_model_json`、`parse` 和 `check` 接口。MoonCTL 的许可证为 Apache-2.0，它只作为此实验模块的依赖。[上游源码和许可证](https://github.com/length-super/moonctl/tree/4174d616c4fe84236aa57782dd247f7320e20738)

## 模型与性质

每个案例以 [docs/models](../../docs/models) 中的一份 JSON 为唯一输入。Moonlock 直接检查该输入。MoonCTL 的适配器沿相同转移从初态枚举可达状态，在目标状态结束枚举，为所有目标标记原子命题 `goal`，并保留动作、边顺序和平行边。MoonCTL 中死端的隐式自环不改变本实验所查的两个性质。

- `EF goal` 检查是否存在到达目标的路径。此公式为假的可达状态数，对应 Moonlock 的卡死状态数。
- `AG (EF goal)` 检查沿任意走法抵达的每个状态是否仍有路径到达目标。失败时，两者都能返回最短反例。

## 实测结果

| 输入 | MoonCTL 起点 EF / AG(EF) | Moonlock 单版本状态 | 可达状态 / 边 / 卡死状态 | 两者给出的最短反例 |
| --- | --- | --- | --- | --- |
| approval | 真 / 假 | risk | 5 / 5 / 2 | 提交 → 退回修改 |
| approval-fixed | 真 / 真 | safe | 4 / 4 / 0 | 无 |
| review-before | 真 / 假 | risk | 5 / 7 / 1 | 暂挂 |
| review-after | 真 / 假 | risk | 5 / 7 / 1 | 暂挂 |

后两行的 `EF goal` 满足集都是草稿、待分派、待评审、已通过，`AG (EF goal)` 满足集都是待评审、已通过。最短完成路线都是“提交 → 普通复核 → 通过”。脚本还逐状态核对这两个公式在前后版本的满足集，并比较两个检查器返回的操作和状态轨迹。

把后两份 JSON 一起传入 Moonlock 的跨版本接口后，最短回归操作是“提交 → 加急复核”。旧版到达待评审，下一步“通过”即可完成。新版到达无人处理，之后只能添加备注。上表比较的是同一原始模型上的两条 CTL 查询。重新编码动作或构建版本乘积模型，也可以向通用模型检查器查询跨版本性质。本实验展示了 Moonlock 如何直接读取原始的两份工作流并产生该诊断。
