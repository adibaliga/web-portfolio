import type { Metadata } from 'next';
import { Inter, Fira_Code } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Adithya Baliga B | Senior Software Developer',
  description: 'Portfolio of Adithya Baliga B - Senior Software Developer with 6+ years of experience in full-stack development, specializing in React, Next.js, and modern web technologies.',
  keywords: ['Adithya Baliga', 'Senior Software Developer', 'Full-stack Developer', 'React', 'Next.js', 'Portfolio'],
  authors: [{ name: 'Adithya Baliga B' }],
  creator: 'Adithya Baliga B',
  openGraph: {
    title: 'Adithya Baliga B | Senior Software Developer',
    description: 'Portfolio of Adithya Baliga B - Senior Software Developer with 6+ years of experience',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adithya Baliga B | Senior Software Developer',
    description: 'Portfolio of Adithya Baliga B - Senior Software Developer',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${firaCode.variable} font-sans antialiased`}>
        <ThemeProvider>
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

