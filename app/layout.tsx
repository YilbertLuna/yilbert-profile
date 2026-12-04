import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { profile } from "./data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://yilbert.site"),
  title: `${profile.name} · Desarrollador full stack`,
  description: profile.intro,
  openGraph: {
    title: profile.name,
    description: profile.title,
    url: "https://yilbert.site",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {/* Solo envían datos en Vercel con Analytics y Speed Insights activados; en local no hacen nada */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
