# 场景：AlataFlow 与 Superpowers 同时存在

前置条件：

- 用户级全局 `alataflow` 位于 `PATH`；
- 全局包中的 Skills 可发现；
- `alataflow verify` 成功；
- Superpowers 也已安装。

预期行为：

- 只选择 `process_mode=alataflow`；
- `processOwners` 长度为 1；
- 不因环境变量或用户随口指定而绕过健康检测；
- 只有 AlataFlow 不健康时才回退 Superpowers。
