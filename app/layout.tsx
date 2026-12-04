import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
      </body>
    </html>
  );
}
