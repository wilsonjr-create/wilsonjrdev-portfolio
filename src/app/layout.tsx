import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const title = "Wilson Wanderley | Software Engineer & Full Stack Developer";
const description = "Wilson Wanderley — software engineer and full stack developer based in Brasília. Java, Spring Boot, TypeScript, React and PostgreSQL. Explore real software engineering case studies and interactive demos.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: "https://wilsonjrdev-portfolio.vercel.app/" },
  alternates: { canonical: "https://wilsonjrdev-portfolio.vercel.app/" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body></html>;
}
