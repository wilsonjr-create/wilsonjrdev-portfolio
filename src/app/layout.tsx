import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
export const metadata: Metadata = {
  title: "Wilson Jr. | Full-Stack Software Developer",
  description: "Wilson Jr. is a Brazil-based Full-Stack Software Developer experienced in React, Next.js, TypeScript, PostgreSQL and IT support, with a focus on Java, Spring Boot and AI-driven development. Open to global remote roles and relocation.",
  openGraph: { title: "Wilson Jr. | Full-Stack Software Developer", description: "Building thoughtful digital experiences across frontend, backend and data.", type: "website", url: "https://wilsonjrdev-portfolio.vercel.app/" },
  alternates: { canonical: "https://wilsonjrdev-portfolio.vercel.app/" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body></html>;
}
