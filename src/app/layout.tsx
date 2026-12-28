import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import '@fontsource/roboto-slab/400.css';
import '@fontsource/roboto-slab/500.css';
import '@fontsource/roboto-slab/600.css';
import '@fontsource/roboto-slab/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vani Vidyalaya — Senior Secondary & Junior College, Chennai',
  description:
    'Vani Vidyalaya Senior Secondary & Junior College, K.K. Nagar West, Chennai. CBSE Affiliation No. 1930186 • Shaping confident, value-driven learners since 2002.',
  icons: {
    icon: '/assets/logos/favicon.webp',
    apple: '/assets/logos/favicon.webp',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
