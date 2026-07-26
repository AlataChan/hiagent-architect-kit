# HiAgent References Routing Index

## Read First

1. `platform-version-matrix.md`: confirm version evidence scope.
2. `hiagent-runtime-rules.md`: confirm verified runtime rules.
3. The Handbook folder in the table below that directly matches the current question.

| Question | Directory |
|---|---|
| What the platform is and how to start | `hiagent-handbook/raw/overview/` |
| Agent creation, management, and APIs | `hiagent-handbook/raw/agent/` |
| Workflow, nodes, and exceptions | `hiagent-handbook/raw/workflow/` |
| Knowledge base, upload, and APIs | `hiagent-handbook/raw/knowledge-base/` |
| Plugins, databases, and prompts | `hiagent-handbook/raw/plugin/` |
| Model management and experience | `hiagent-handbook/raw/model/` |
| Publishing, approval, organization, audit | `hiagent-handbook/raw/operation/` |
| Channels, authentication, deployment, callbacks | `hiagent-handbook/raw/integration/` |
| Concept navigation | `hiagent-handbook/wiki/concepts/` |

## Usage Rules

- Look up the single directory for the question; do not read the entire Handbook by default.
- Raw Markdown may contain page-extraction noise; verify context before citing.
- Version ranges in filenames take precedence over inference.
- When versions do not match, state evidence scope and propose PoC.
- In external implementation plans, cite document titles or package-relative paths only; do not expose source-machine paths.
