# Git HOL 2: Branching & Merging

## Objectives
1. Create and manage feature branches.
2. Merge feature branch into main.
3. Resolve merge conflicts.

## Step-by-Step Commands

```bash
# 1. Create and Switch Branch
git checkout -b feature/login

# 2. Make changes in feature branch
echo "function login() { return true; }" > login.js
git add login.js
git commit -m "feat: add login implementation"

# 3. Merge back to main
git checkout main
git merge feature/login

# 4. Conflict Resolution Strategy
# If conflict arises during merge:
git status
# Edit conflicting file, mark resolved, then:
git add .
git commit -m "fix: resolve merge conflict in login.js"
```
