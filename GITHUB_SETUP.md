# GitHub Repository Setup Instructions

## Creating the GitHub Repository

1. **Go to GitHub.com** and sign in to your account

2. **Create a new repository**:
   - Click the "+" icon in the top right corner
   - Select "New repository"
   - Repository name: `bloodconnect-olongapo`
   - Description: `Centralized blood donor communication system for Olongapo City - connecting donors, hospitals, and City Health Office`
   - Make it Public (recommended for open source) or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
   - Click "Create repository"

3. **Connect your local repository**:
   Run these commands in your terminal:

   ```bash
   # Add the GitHub repository as remote origin
   git remote add origin https://github.com/YOUR_USERNAME/bloodconnect-olongapo.git
   
   # Push your code to GitHub
   git branch -M main
   git push -u origin main
   ```

   Replace `YOUR_USERNAME` with your actual GitHub username.

## Alternative: Using GitHub CLI (if installed)

If you have GitHub CLI installed:

```bash
# Create repository and push in one command
gh repo create bloodconnect-olongapo --public --source=. --remote=origin --push
```

## Repository Settings Recommendations

After creating the repository:

1. **Enable Discussions** (Settings > Features)
2. **Add Topics**: `blood-donation`, `next-js`, `philippines`, `olongapo`, `healthcare`, `emergency-system`
3. **Set up Branch Protection** for `main` branch (Settings > Branches)
4. **Add Collaborators** if working with a team

## Environment Variables for Production

When deploying, you'll need to set up these environment variables:
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `EMAIL_SERVER_*` (Gmail SMTP settings)

## Next Steps

1. Create the GitHub repository using the steps above
2. Set up deployment on Vercel/Netlify
3. Configure Gmail SMTP for email alerts
4. Add sample data and test the system
5. Set up CI/CD pipeline (optional)

## Repository URL

Once created, your repository will be available at:
`https://github.com/YOUR_USERNAME/bloodconnect-olongapo`