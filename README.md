# Secure Mobile Agent Blueprint

一个可复用的“手机端私人秘书”架构蓝图。它展示如何把即时通讯入口、项目状态、任务分派与高影响操作审批分离开：消息可以自然语言化，执行权限必须是确定、可审计和最小化的。

该仓库**不含**任何真实聊天账号、联系人、Cookie、令牌、聊天记录、投资数据、项目路径或第三方平台凭据；它是可替换适配器的参考实现，而非任何特定平台的登录工具。

## 设计目标

- 让用户能从手机查询已登记项目的脱敏状态，并将普通任务路由给固定负责人。
- 将删除、发布、安装、重启、网络暴露等动作统一停在一次性审批闸门前。
- 让原始消息始终被当作不可信数据，不能进入 shell、文件路径或可执行命令的控制位。
- 使用稳定状态码和审计记录，便于恢复、复盘与自动化测试。

## 架构

```text
Messaging adapter
  -> Exact administrator authentication
  -> Intent parser (allowlisted intents only)
  -> Project registry (fixed IDs / fixed targets)
  -> Durable request + audit store
  -> Reviewed adapters
       |- Read-only status adapter
       |- Fixed project-task adapter
       |- Scan / plan adapter
       `- Approval gate for high-impact actions
  -> Redacted response formatter
```

详细边界见 [architecture](docs/architecture.md) 与 [security model](docs/security-model.md)。

## 快速开始

1. 复制 `.env.example` 为本地 `.env`，填入你自己的消息平台配置；不要提交 `.env`。
2. 在 `src/project-registry.example.js` 中登记你拥有权限管理的项目，使用固定 ID 和固定适配器目标。
3. 根据自己的消息平台实现 `MessagingAdapter`；适配器只能调用 `intent-router.js` 暴露的受限意图。
4. 对扫描、审批、状态和任务分派编写集成测试后，再接入真实项目。

## 允许与拒绝

默认允许：项目简报、状态查询、固定负责人接收的普通任务、只读诊断。

默认拒绝或转审批：删除、清理、停止进程、对外发布、安装、覆盖、批量移动、账户与网络权限变更。

## 状态码

`UNAUTHORIZED`、`PROJECT_NOT_REGISTERED`、`PROJECT_EXCLUDED`、`AMBIGUOUS_PROJECT`、`APPROVAL_REQUIRED`、`APPROVAL_EXPIRED`、`ACTION_FAILED`、`ACTION_RESULT_UNCERTAIN`。

## License

MIT. 在接入任何实际平台前，请自行审查对应平台条款、权限与数据合规要求。
