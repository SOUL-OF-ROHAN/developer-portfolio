# GitHub Pages Deployment Guide

This guide provides end-to-end instructions for hosting your portfolio on **GitHub Pages** with automated SSL/TLS certificates and optional custom domain support.

---

## ⚡ Quick Deployment (5 Minutes)

### Step 1: Initialize Git Repository
Open your terminal in the `developer-portfolio` folder:

```bash
# Navigate to portfolio folder
cd developer-portfolio

# Initialize a new git repository
git init

# Stage all files
git add .

# Create initial commit
git commit -m "feat: initial release of B.Tech CSE portfolio"
```

### Step 2: Create a GitHub Repository
1. Log into your account at [github.com](https://github.com).
2. Click the **+** (plus icon) in the top-right corner and select **New repository**.
3. Name your repository:
   - For a user site: `[your-username].github.io` *(site will deploy directly to `https://[your-username].github.io`)*.
   - For a project site: `portfolio` *(site will deploy to `https://[your-username].github.io/portfolio/`)*.
4. Set visibility to **Public**.
5. Leave "Add a README file", ".gitignore", and license **unchecked** (we already have our files).
6. Click **Create repository**.

### Step 3: Push Code to GitHub
Link your local repository to GitHub and push your `main` branch:

```bash
# Rename branch to main (if not already)
git branch -M main

# Add your remote URL (replace [your-username] and [repo-name])
git remote add origin https://github.com/[your-username]/[repo-name].git

# Push files
git push -u origin main
```

---

## 🌐 Step 4: Configure GitHub Pages Settings

1. On your repository page on GitHub, click the **Settings** tab (gear icon).
2. In the left sidebar under the "Code and automation" section, click **Pages**.
3. Under **Build and deployment**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `main` branch and `/ (root)` folder.
   - Click **Save**.
4. GitHub will trigger the **pages-build-deployment** GitHub Action workflow.
5. Wait 60–90 seconds, then refresh the page. You will see a banner:
   > *"Your site is live at `https://[your-username].github.io/[repo-name]/`"*

---

## 🔒 Step 5: (Optional) Custom Domain Setup

To link your own personal domain (e.g., `alexkumar.dev` or `www.alexkumar.dev`):

### In GitHub Settings:
1. Under **Settings > Pages > Custom domain**, enter your domain name (e.g., `alexkumar.dev`).
2. Click **Save**. GitHub will automatically create a `CNAME` file in your repository.
3. Check the box **Enforce HTTPS** (may take a few minutes while Let's Encrypt provisions your SSL certificate).

### In your DNS Provider (Cloudflare, Namecheap, GoDaddy, Google Domains):
Add the following DNS records:

#### Apex Domain (`alexkumar.dev`):
Create four **A Records** pointing to GitHub Pages IP addresses:
```text
Type: A | Name: @ | Value: 185.199.108.153 | TTL: Automatic
Type: A | Name: @ | Value: 185.199.109.153 | TTL: Automatic
Type: A | Name: @ | Value: 185.199.110.153 | TTL: Automatic
Type: A | Name: @ | Value: 185.199.111.153 | TTL: Automatic
```

#### Subdomain / WWW (`www.alexkumar.dev`):
Create a **CNAME Record**:
```text
Type: CNAME | Name: www | Value: [your-username].github.io | TTL: Automatic
```

---

## 🛠️ Post-Deployment Verification Checklist

- [ ] Open your live URL on desktop and mobile devices.
- [ ] Test the **Resume (PDF)** download link: ensure `assets/resume.pdf` downloads properly.
- [ ] Test all internal anchor navigation (`#about`, `#skills`, `#projects`, `#education`, `#certifications`, `#contact`).
- [ ] Test project filter buttons (`All`, `Full-Stack`, `Systems & Algorithms`, `Tools & DevOps`).
- [ ] Submit the contact form to verify client-side validation and test the mailto / copy email actions.
- [ ] Visit an intentional 404 URL (e.g., `https://[your-site]/nonexistent-page`) to confirm `404.html` renders properly.
- [ ] Verify GitHub and LinkedIn links open in a new browser tab with `rel="noopener noreferrer"`.
