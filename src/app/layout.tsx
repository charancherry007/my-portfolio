import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import InteractiveBackground from "@/components/ui/InteractiveBackground";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Charan Kumar | Senior QA Automation Engineer (SDET)",
  description: "Futuristic portfolio of Charan Kumar, a Senior QA Automation Engineer specializing in AI-driven testing, Playwright, and Selenium.",
  keywords: ["SDET", "QA Automation", "Playwright", "Selenium", "AI in Testing", "Charan Kumar", "Automation Architect"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${firaCode.variable} antialiased selection:bg-neon-blue/30 font-sans text-foreground bg-background relative overflow-x-hidden`}
      >
        <InteractiveBackground />
        <div className="relative z-10">
          <Navbar />
          <div className="min-h-screen">
            {children}
          </div>
          <Footer />
        </div>

        {/* Global decorative elements */}
        <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-[150px] -z-20" />
        <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-[150px] -z-20" />
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] border border-neon-blue/10 rounded-full -z-20" />
      </body>
    </html>
  );
}
