import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google';
import { MotionRoot } from '@/components/motion/MotionRoot';
import { SoundSwitch } from '@/components/sound/SoundSwitch';
import { site } from '@/content/site';
import './globals.css';

const serif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--f-serif',
});
const sans = Inter({ subsets: ['latin'], variable: '--f-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--f-mono', preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: site.title,
    description: site.description,
    url: '/',
    siteName: site.name,
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
};
export const viewport: Viewport = { themeColor: '#F7F3FF', width: 'device-width', initialScale: 1 };

const boot = `(function(d){d.classList.add('js');location.hash||d.classList.add('lazy');d.style.setProperty('--vw',d.clientWidth||innerWidth);d.style.setProperty('--vh',innerHeight)})(document.documentElement)`;

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  description: site.description,
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'SRM IST' },
    { '@type': 'CollegeOrUniversity', name: "Masters' Union" },
  ],
  sameAs: [site.linkedin],
};
const beacon = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a href="#main" className="skip pill pill-dark">
          Skip to content
        </a>
        {children}
        <SoundSwitch />
        <MotionRoot />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {beacon && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: beacon })}
          />
        )}
      </body>
    </html>
  );
}
