import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://www.griotreels.com'),
  title: "Griot Reels | Stories That Stay",
  description: "Original serialized stories of sacrifice, love, faith, and the African diaspora.",
  keywords: ['African cinema', 'diaspora stories', 'short-form cinema', 'Griot Reels', 'serialized stories'],
  openGraph: { type: 'website', locale: 'en_US', siteName: 'Griot Reels', title: 'Griot Reels | Stories That Stay', description: 'Original serialized stories for a global audience.', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Griot Reels - Stories That Stay' }] },
  twitter: { card: 'summary_large_image', title: 'Griot Reels | Stories That Stay', description: 'Original serialized stories for a global audience.', images: ['/og.png'] },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Courier+Prime:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body><a className="skip-link" href="#main-content">Skip to stories</a>{children}</body>
    </html>
  );
}
