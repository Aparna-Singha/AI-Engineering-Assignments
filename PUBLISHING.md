# Publish this coursework to the student's GitHub account

This implementation has **not** been pushed to GitHub. The connected GitHub integration can update accessible repositories but could not create a new one. The student must create an empty repository first, or publish from their own authenticated Git terminal.

1. In GitHub, create an empty repository under `Aparna-Singha` named `AI-Engineering-Assignments`: https://github.com/new . Do **not** initialize it with README, `.gitignore` or license because this project already includes those.
2. Extract `AI-Engineering-Assignments-Week1.zip` to a local folder, then open a terminal in the extracted `AI-Engineering-Assignments` directory.
3. Review the source and ensure you comply with the instructor's AI-assistance and submission rules.
4. When npm access is available, run `npm install`, `npm run check`, `npm test`, and `npm run test:http`. Install and run live provider acceptance scenarios separately with API keys kept only in `.env` files.
5. Publish with your own authenticated Git identity:

```bash
git init -b main
git add .
git status --short
git commit -m "feat: implement AI Engineering Week 1 assignments"
git remote add origin https://github.com/Aparna-Singha/AI-Engineering-Assignments.git
git push -u origin main
```

Never push `.env`, `node_modules`, API keys, or unredacted personal screenshots. If Git requires authentication, use Git Credential Manager/your configured GitHub sign-in; never paste a personal access token into the chat.

**Do not claim fully verified submission readiness** until live Gemini and Tavily behaviors, at least five genuine response screenshots per assignment, and tool execution logs for agent assignments have been observed and added to the repo.
