# Deployment Guide

This guide will help you deploy your portfolio to GitHub and host it on Vercel (recommended for Next.js) or other platforms.

## 📦 Step 1: Push to GitHub

### 1.1 Initialize Git Repository (if not already done)

```bash
git init
```

### 1.2 Add All Files

```bash
git add .
```

### 1.3 Create Initial Commit

```bash
git commit -m "Initial commit: Portfolio website"
```

### 1.4 Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Repository name: `portfolio-website` (or your preferred name)
4. Description: "My professional portfolio website"
5. Choose **Public** or **Private**
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **"Create repository"**

### 1.5 Connect Local Repository to GitHub

GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## 🚀 Step 2: Deploy to Vercel (Recommended)

Vercel is the easiest and best platform for Next.js applications.

### 2.1 Sign Up for Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Sign up with your **GitHub account** (recommended)

### 2.2 Import Your Repository

1. Once logged in, click **"Add New..."** → **"Project"**
2. Import your `portfolio-website` repository
3. Vercel will auto-detect it's a Next.js project

### 2.3 Configure Environment Variables

1. In the project settings, go to **"Environment Variables"**
2. Add your EmailJS variables (if using contact form):
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

### 2.4 Deploy

1. Click **"Deploy"**
2. Wait for the build to complete (usually 1-2 minutes)
3. Your site will be live at: `https://your-project-name.vercel.app`

### 2.5 Custom Domain (Optional)

1. Go to **Settings** → **Domains**
2. Add your custom domain (e.g., `yourname.com`)
3. Follow Vercel's instructions to configure DNS

## 🌐 Alternative Hosting Options

### Option 2: Netlify

1. Go to [netlify.com](https://www.netlify.com)
2. Sign up with GitHub
3. Click **"Add new site"** → **"Import an existing project"**
4. Select your repository
5. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Functions directory**: `netlify/functions` (optional)
6. Add environment variables in **Site settings** → **Environment variables**
7. Click **"Deploy site"**

### Option 3: GitHub Pages (Requires Static Export)

For GitHub Pages, you need to configure Next.js for static export:

1. Update `next.config.js`:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // Enable static export
  images: {
    unoptimized: true, // Required for static export
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig
```

2. Update `package.json`:
```json
{
  "scripts": {
    "export": "next build"
  }
}
```

3. Deploy to GitHub Pages:
   - Go to repository **Settings** → **Pages**
   - Source: **GitHub Actions**
   - Create `.github/workflows/deploy.yml` (see below)

### Option 4: AWS Amplify

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
2. Click **"New app"** → **"Host web app"**
3. Connect to GitHub and select your repository
4. Configure build settings (auto-detected for Next.js)
5. Add environment variables
6. Click **"Save and deploy"**

## 🔧 GitHub Actions for Automated Deployment

Create `.github/workflows/deploy.yml` for automated deployments:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm run test
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 📝 Pre-Deployment Checklist

Before deploying, make sure to:

- [ ] Update email addresses in Contact and Footer components
- [ ] Update social media links
- [ ] Add your resume PDF to `public/resume.pdf`
- [ ] Update project data with your actual projects
- [ ] Set up environment variables (EmailJS)
- [ ] Test the site locally: `npm run build && npm run start`
- [ ] Test on mobile devices
- [ ] Check all links work correctly
- [ ] Verify images load properly
- [ ] Test contact form (if using EmailJS)

## 🔐 Environment Variables Setup

Create a `.env.local` file for local development:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

**Important**: Never commit `.env.local` to Git. Add it to `.gitignore`.

For production (Vercel/Netlify), add these as environment variables in the platform's dashboard.

## 📊 Post-Deployment

After deployment:

1. **Test the live site**:
   - Check all pages load correctly
   - Test navigation links
   - Verify responsive design
   - Test contact form

2. **SEO Optimization**:
   - Update `app/layout.tsx` with your actual domain
   - Submit sitemap to Google Search Console
   - Add social media meta tags

3. **Analytics** (Optional):
   - Add Google Analytics
   - Add Vercel Analytics (if using Vercel)

## 🆘 Troubleshooting

### Build Errors

- Check Node.js version (should be 18+)
- Clear `.next` folder: `rm -rf .next`
- Clear node_modules: `rm -rf node_modules && npm install`

### Image Issues

- Ensure images are accessible
- Check `next.config.js` image domains

### Environment Variables Not Working

- Make sure variables are prefixed with `NEXT_PUBLIC_` for client-side access
- Verify variables are set in hosting platform
- Redeploy after adding variables

## 📚 Additional Resources

- [Next.js Deployment Documentation](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com/)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)

---

**Recommended**: Use **Vercel** for the easiest and best Next.js deployment experience!

