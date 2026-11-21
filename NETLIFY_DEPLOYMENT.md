# Complete Netlify Deployment Guide for Rohan Dipak Yadav's Portfolio

This guide outlines how to host your developer portfolio live online on **Netlify** with free global CDN and automated SSL/HTTPS encryption.

---

## ⚡ Method 1: Netlify Drop (Fastest — Live in 30 Seconds)

You do **not** need git, command line tools, or any complex setup. You can deploy directly from your web browser!

### Step 1: Open Netlify Drop
Open your web browser (Chrome, Edge, Firefox, or Brave) and go to:
👉 **[https://app.netlify.com/drop](https://app.netlify.com/drop)**

### Step 2: Drag and Drop the Portfolio
Choose either option:
- **Option A (Folder):** Drag the entire `developer-portfolio` folder directly into the dotted box on the webpage.
- **Option B (ZIP File):** Drag the pre-packaged `rohan-yadav-portfolio.zip` file (located in `C:\Users\LENVO\developer-portfolio\rohan-yadav-portfolio.zip`) into the box.

### Step 3: Instant Live Site
Within 5 to 10 seconds, Netlify will process the files and assign you a live public URL (e.g., `https://brave-curie-12345.netlify.app`).

### Step 4: Claim Your Custom Name (Free)
1. Sign in or create a free Netlify account to claim the site permanently.
2. In your site dashboard, go to **Site configuration** &rarr; **General** &rarr; **Site details**.
3. Click **Change site name**.
4. Type: `rohan-yadav-portfolio` or `rohan-dipak-yadav`.
5. Click **Save**. Your site is now live at:
   🌐 **`https://rohan-yadav-portfolio.netlify.app`**

---

## 🔄 Method 2: Netlify via GitHub (Continuous Deployment)

If you prefer continuous deployment (where every git commit automatically updates your live site):

### Step 1: Push Code to GitHub
Open PowerShell in the `developer-portfolio` folder and run:

```powershell
cd C:\Users\LENVO\developer-portfolio
git init
git add .
git commit -m "feat: initial release of Rohan Dipak Yadav portfolio"
git branch -M main
git remote add origin https://github.com/[your-github-username]/rohan-portfolio.git
git push -u origin main
```

### Step 2: Connect GitHub to Netlify
1. Log into your free account at [https://app.netlify.com](https://app.netlify.com).
2. Click **Add new site** &rarr; **Import an existing project**.
3. Select **GitHub** and grant Netlify access.
4. Select your `rohan-portfolio` repository.
5. In **Build settings**:
   - **Base directory:** *(leave blank)*
   - **Build command:** *(leave blank)*
   - **Publish directory:** `.` (root directory)
6. Click **Deploy site**.
7. Netlify will build and deploy the site in 15 seconds. Every future `git push` will automatically trigger a new deployment.

---

## 🌐 Custom Domain Setup (Optional)

If you purchase a custom domain (e.g., `rohanyadav.in` or `rohandyadav.com`):

1. In your Netlify Site dashboard, click **Domain management** &rarr; **Add a domain**.
2. Enter your custom domain name.
3. In your domain registrar (GoDaddy, Namecheap, Hostinger, etc.), add the DNS CNAME record:
   - **Type:** `CNAME`
   - **Name:** `www`
   - **Value:** `rohan-yadav-portfolio.netlify.app`
4. Netlify will automatically generate a free Let's Encrypt SSL/TLS certificate for HTTPS security.

---

## ✅ Post-Deployment Verification Checklist

Once your site is live on Netlify, test the following:
- [ ] Visit your live URL on both desktop and mobile devices.
- [ ] Click **"Download Resume (PDF)"** to verify that `Rohan_Dipak_Yadav_Resume.pdf` downloads properly.
- [ ] Click the phone link `+91 8482846621` on a mobile device to test calling.
- [ ] Click the email link `rohandyadav@gmail.com` to test opening the default email client.
- [ ] Test the contact form submission to confirm client validation and feedback modal.
- [ ] Test project filter tabs (`All`, `Full-Stack Java`, `SQL & DBMS`, `Cloud`).
- [ ] Test navigating to `https://[your-site].netlify.app/404` to verify the custom 404 error page.
