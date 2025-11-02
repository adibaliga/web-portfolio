# Portfolio Website - Adithya Baliga B

A modern, professional portfolio website showcasing my work as a Senior Software Developer. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🌟 Features

- **Modern Design**: Clean, minimalist aesthetic with smooth animations
- **Dark/Light Mode**: Toggle between themes with persistent preference
- **Fully Responsive**: Mobile-first approach ensuring great experience on all devices
- **Performance Optimized**: Lazy loading, image optimization, and efficient code splitting
- **SEO Ready**: Proper meta tags and semantic HTML
- **Accessibility**: WCAG AA compliant with keyboard navigation support
- **Smooth Animations**: Powered by Framer Motion for engaging interactions
- **Project Showcase**: Filterable and searchable project gallery
- **Contact Form**: Integrated with EmailJS for easy communication

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd PORTFOLIO-Nov
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure EmailJS (optional, for contact form):
   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Get your Service ID, Template ID, and Public Key
   - Add them to `.env.local`

5. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
PORTFOLIO-Nov/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   ├── Navigation.tsx      # Navigation bar
│   ├── Footer.tsx          # Footer component
│   ├── ThemeProvider.tsx   # Theme context provider
│   └── ProjectModal.tsx    # Project detail modal
├── data/
│   ├── projects.ts         # Project data
│   ├── experience.ts       # Work experience data
│   └── skills.ts           # Skills data
├── lib/
│   └── utils.ts            # Utility functions
├── types/
│   └── index.ts            # TypeScript type definitions
└── public/                 # Static assets
```

## 🎨 Customization

### Updating Personal Information

1. **About Section**: Edit `components/sections/About.tsx`
2. **Hero Section**: Edit `components/sections/Hero.tsx`
3. **Contact Information**: Edit `components/sections/Contact.tsx` and `components/Footer.tsx`
4. **Social Links**: Update URLs in `components/sections/Contact.tsx` and `components/Footer.tsx`

### Adding Projects

Edit `data/projects.ts` to add or modify projects:

```typescript
{
  id: 'unique-id',
  title: 'Project Title',
  description: 'Short description',
  longDescription: 'Detailed description',
  image: 'image-url',
  technologies: ['Tech1', 'Tech2'],
  category: 'web' | 'mobile' | 'full-stack' | 'iot',
  features: ['Feature 1', 'Feature 2'],
  liveUrl: 'https://example.com',
  githubUrl: 'https://github.com/...',
  achievements: ['Achievement 1']
}
```

### Updating Experience

Edit `data/experience.ts` to update work experience:

```typescript
{
  id: 'unique-id',
  company: 'Company Name',
  role: 'Job Title',
  location: 'Location',
  startDate: 'YYYY-MM-DD',
  endDate: 'YYYY-MM-DD' | null,
  description: ['Description point 1', 'Description point 2'],
  technologies: ['Tech1', 'Tech2']
}
```

### Updating Skills

Edit `data/skills.ts` to modify skills:

```typescript
{
  name: 'Skill Name',
  category: 'frontend' | 'backend' | 'mobile' | 'tools' | 'other',
  proficiency: 'advanced' | 'intermediate' | 'beginner'
}
```

### Changing Colors

Edit `tailwind.config.ts` to customize the color scheme. The primary color can be modified in the `colors` section.

### Adding Resume

1. Add your resume PDF to `public/resume.pdf`
2. The download button in the Hero section will automatically link to it

## 🔧 Configuration

### EmailJS Setup

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create a service (e.g., Gmail)
3. Create an email template
4. Get your Public Key
5. Add the following to `.env.local`:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### Analytics (Optional)

To add Google Analytics:

1. Add your tracking ID to `.env.local`:
```env
NEXT_PUBLIC_GA_ID=your_tracking_id
```

2. Add the Google Analytics script to `app/layout.tsx` (see Next.js Analytics documentation)

## 🚢 Deployment

### Quick Deploy to Vercel

1. Push your code to GitHub (see [DEPLOYMENT.md](DEPLOYMENT.md) for detailed steps)
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy! Your site will be live in minutes

### Detailed Deployment Guide

For comprehensive deployment instructions including:
- GitHub setup
- Vercel deployment
- Alternative hosting options (Netlify, AWS Amplify, GitHub Pages)
- Environment variables setup
- Custom domain configuration

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for the complete guide.

### Other Platforms

This is a standard Next.js application and can be deployed to any platform that supports Next.js:
- **Vercel** (Recommended - Best for Next.js)
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run cypress:open` - Open Cypress test runner
- `npm run cypress:run` - Run Cypress tests headless
- `npm run storybook` - Start Storybook
- `npm run build-storybook` - Build static Storybook

## 🛠️ Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form
- **Email**: EmailJS
- **Icons**: Lucide React
- **Fonts**: Inter, Fira Code

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Adithya Baliga B**
- Location: Mangaluru, India
- Email: your.email@example.com
- Portfolio: [Your Portfolio URL]

## 🙏 Acknowledgments

- Design inspiration from [Brittany Chiang](https://brittanychiang.com) and [Lee Robinson](https://leerob.io)
- Icons by [Lucide](https://lucide.dev)

---

Made with ❤️ using Next.js and Tailwind CSS

