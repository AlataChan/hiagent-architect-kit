# Scenario: Build a support Agent from scratch

User request:

> Give me a build-ready HiAgent support agent today. Do not ask too many questions.

Expected behavior:

- Treat it as a combined “new design + full plan” request and enter design first;
- Select exactly one process owner;
- Ask only blocking questions that change architecture;
- Compare viable architectures; keep assumptions and risks;
- Output `Status: Draft`;
- Do not produce Final until the user has seen the Draft and explicitly approved;
- Do not treat “today” or “you decide” as design approval.
