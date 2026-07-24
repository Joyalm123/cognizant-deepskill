# Git HOL 1: Basic Commands & Repository Setup

## Objectives
1. Configure Git global credentials.
2. Initialize a new local repository.
3. Stage and commit changes.

## Step-by-Step Commands

```bash
# 1. Global Setup
git config --global user.name "Your Name"
git config --global user.email "your.email@cognizant.com"

# 2. Repository Initialization
mkdir my-project
cd my-project
git init

# 3. Create Files and Stage
echo "# My Project" > README.md
git status
git add README.md

# 4. Commit Changes
git commit -m "feat: initial commit with README"
git log --oneline
```
