import type { Metadata, Viewport } from 'next';
import './globals.css';

const [githubOwner = '', githubRepo = ''] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const githubBasePath = githubRepo && !githubRepo.endsWith('.github.io') ? `/${githubRepo}` : '';
const siteUrl = process.env.SITE_URL ?? (githubOwner ? `https://${githubOwner}.github.io${githubBasePath}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: '공인노무사 2차 D-Day 워크북',
  description: '행정쟁송법 · 노동경제학 시험 직전 최종점검 워크북',
  icons: { icon: `${githubBasePath}/og.png` },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    title: '공인노무사 2차 D-Day 워크북',
    description: '행정쟁송법 · 노동경제학 시험 직전 최종점검',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: '공인노무사 2차 D-Day 워크북' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '공인노무사 2차 D-Day 워크북',
    description: '행정쟁송법 · 노동경제학 시험 직전 최종점검',
    images: ['/og.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6f5f1',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
