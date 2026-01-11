# GitHub Setup Instructions

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `custom-browser` (or your preferred name)
3. Description: "Custom cross-platform browser with Ollama AI integration"
4. Choose Public or Private
5. **DO NOT** check "Add a README file", "Add .gitignore", or "Choose a license"
6. Click "Create repository"

## Step 2: Connect and Push

After creating the repository, run these commands (replace `YOUR_USERNAME` and `REPO_NAME` with your actual values):

```bash
# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## Alternative: Using SSH

If you have SSH keys set up with GitHub:

```bash
git remote add origin git@github.com:YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

## Quick Setup Script

If you want to automate this, you can run:

```bash
# Replace these variables
GITHUB_USERNAME="your-username"
REPO_NAME="custom-browser"

git remote add origin https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git
git branch -M main
git push -u origin main
```
