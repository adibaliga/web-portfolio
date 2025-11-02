# Quick Setup Guide

## 1. Environment Variables

Create a `.env.local` file in the root directory with:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

**To get EmailJS credentials:**
1. Sign up at https://www.emailjs.com/
2. Create a service (e.g., Gmail)
3. Create an email template
4. Copy your Service ID, Template ID, and Public Key

## 2. Personal Information Updates

Update the following files with your information:

- **Email**: `components/sections/Contact.tsx` and `components/Footer.tsx`
- **Social Links**: `components/sections/Contact.tsx` and `components/Footer.tsx`
- **Location**: Already set to "Mangaluru, India" in multiple files
- **About Section**: `components/sections/About.tsx`

## 3. Resume

Add your resume PDF to `public/resume.pdf`. The download button in the Hero section will automatically link to it.

## 4. Projects

Edit `data/projects.ts` to update project information with your actual projects.

## 5. Experience

Edit `data/experience.ts` to update your work experience (already populated with your provided info).

## 6. Run the Project

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## 7. Deploy

Push to GitHub and deploy to Vercel (recommended) or your preferred platform.

---

For detailed documentation, see [README.md](README.md)

