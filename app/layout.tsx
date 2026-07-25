import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://griotreels.com"),
  title: "Griot Reels | African Stories for the Short-Form Era",
  description:
    "Griot Reels creates original serialized African and diaspora stories and demonstrates a narrow TikTok draft-upload workflow for the official brand account.",
  openGraph: {
    title: "Griot Reels",
    description:
      "Original cultural storytelling, serialized for vertical video, with a transparent TikTok Content Posting API demo.",
    images: ["/logo.png"],
  },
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
      <body>{children}</body>
    </html>
  );
}
