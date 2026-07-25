# HiAgent Architect Kit 维护规则

## 产品边界

- 本包是 HiAgent 领域包，不复制或修改 AlataFlow 核心。
- AlataFlow 是首选流程主控，Superpowers 仅在 AlataFlow 不可用时接管。
- 同一任务不得混用两个流程主控。
- 运行时文件不得包含客户名、客户路径或源机器绝对路径。

## Skills

- 每个 Skill 位于 `skills/<kebab-case>/SKILL.md`。
- Frontmatter 只写 `name` 和触发型 `description`。
- 主体保持简洁；长参考放入 `references/`，模板放入 `templates/`。
- 新增或修改行为前先写失败测试，随后实现并复测。

## HiAgent 规则

- Python Code 节点入口必须是 `def handler(input=""):`。
- 使用 `params = input if isinstance(input, dict) else {}` 解包。
- 测试使用 `handler({...})`。
- 未验证的平台事实标为 `TBD（阻塞）` 或推断，不得写成确定支持。

## 交付和验证

提交前运行：

```bash
npm test
npm run verify
```

修改模板或生成方案后，另外运行：

```bash
node bin/hiagent-architect.mjs validate-plan <plan.md>
```

如果没有执行真实 HiAgent 平台 PoC，不得声称部署或 UAT 已通过。
