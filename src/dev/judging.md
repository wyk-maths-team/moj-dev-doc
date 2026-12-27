---
title: 判题与 AI 批改
icon: flask
order: 5
description: 数值判题、QuickJS 自定义判题与 AI 步骤/图片批改链路。
---

# 判题与 AI 批改

## 数值判题

- 接受有限数字，与存储的参考答案相差 `1e-6` 以内即 Accepted。
- 提交的 `ans` 常量算式会先求值；非数字答案按去空白后的字符串匹配。

## 自定义逻辑

- 作者可选的 JavaScript 逻辑在 QuickJS WebAssembly 沙箱里运行：**16 MB 内存、1.5 s** 上限。
- 得分 100 记为 Accepted。
- 实现见 `lib/logic-runner.js`。

## AI 批改

- `/api/steps-grade` 与 `/api/image-grade` 通过模型链批改解答步骤与照片。
- 模型分数 100 分会写入 `userstats.states[pid] = 'passed'` 并入库为 AC；图片批改同样落正式状态。
- 模型链当前为 DeepSeek（`lib/model-router.js`）。

### STEPS 的两阶段与幂等

1. `saveStepsModelResult` 保存模型结果、确定性的 `subid` 以及 `charge/peak`。
2. `finalizeStepsGradingTask` 用 120 秒租约 + checkpoint 幂等地写提交、用户状态、首次奖励、竞赛计分、后续钩子、扣费与用量。
3. 接口若返回 `{ success: true, status: 'processing', taskId }`，**前端继续查询同一个 `taskId`**（见 `map.js:pollStepsGrade`、`pd-extras.js`），不要提示重试新建任务。

## 没有判题器的题

既没有数值 `ans` 也没有自定义 `logic` 的题目，需要启用 AI 批改模式或补上判题实现。

相关阅读：[静态资源版本化](/dev/assets.html)、[后端约定](/dev/backend.html)。
