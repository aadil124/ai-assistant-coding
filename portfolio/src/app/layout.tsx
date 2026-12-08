import type { Metadata } from 'next';
import { Inter, Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Providers from './providers';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Mohd Adil Ansari | Full Stack Developer (MERN)',
  description: 'Professional portfolio of Mohd Adil Ansari, a Full Stack Developer (MERN) with 4+ years of experience in React.js, Node.js, Express.js, and MongoDB across banking, HRMS, lending, healthcare, gaming, and recruitment domains.',
  keywords: ['Mohd Adil Ansari', 'Full Stack Developer', 'MERN Stack Developer', 'React.js Developer', 'Node.js Developer', 'MongoDB', 'TypeScript', 'Software Engineer Portfolio', 'Thane Mumbai Developer'],
  authors: [{ name: 'Mohd Adil Ansari' }],
  creator: 'Mohd Adil Ansari',
  metadataBase: new URL('https://adilansari.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://adilansari.vercel.app',
    title: 'Mohd Adil Ansari | Full Stack Developer (MERN)',
    description: 'Explore the portfolio of Mohd Adil Ansari, building enterprise web applications from React.js & TypeScript UI to REST APIs and MongoDB.',
    siteName: 'Mohd Adil Ansari Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohd Adil Ansari | Full Stack Developer (MERN)',
    description: 'Full Stack Developer (MERN) with 4+ years of experience in React.js, Node.js, Express.js, MongoDB, and Redux Toolkit.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
