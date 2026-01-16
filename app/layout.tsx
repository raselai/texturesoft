import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/Providers";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Texture Software | Digital Agency",
  description: "We craft digital experiences that convert. From stunning websites to AI-powered solutions, we transform your vision into digital reality.",
  keywords: ["web development", "app development", "AI solutions", "digital marketing", "content creation"],
  authors: [{ name: "Texture Software" }],
  openGraph: {
    title: "Texture Software | Digital Agency",
    description: "We craft digital experiences that convert.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="antialiased">
        {/* Fixed Hero Background - must be at root level to work with fixed positioning */}
        <div
          id="hero-fixed-bg"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: '#F9F9F7',
            zIndex: 0,
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
