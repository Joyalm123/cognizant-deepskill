# Git HOL 4 & 5: Advanced History Management & Pull Requests

## Undo & History Commands (HOL 4)
```bash
# Revert a specific commit cleanly
git revert <commit-sha>

# Soft reset (keep staged changes)
git reset --soft HEAD~1

# Cherry Pick a single commit
git cherry-pick <commit-sha>
```

## Pull Request Workflow (HOL 5)
1. Fork upstream repository on GitHub.
2. Clone fork locally: `git clone <fork-url>`
3. Create feature branch: `git checkout -b feature/awesome-feature`
4. Commit & push branch to fork: `git push origin feature/awesome-feature`
5. Open Pull Request on GitHub against upstream `main` branch.
