import type { Metadata } from "next";
import "./globals.css";
import { AppStateProvider } from "@/hooks/useAppState";

export const metadata: Metadata = {
  title: "AuraHealth - Premium AI Emergency Health Assistant",
  description: "AI-powered clinical triage, emergency SOS contacts, real-time hospital finder, and verified first aid guides.",
  keywords: "health, assistant, emergency, first-aid, hospital, artificial intelligence, triage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col antialiased bg-slate-900 dark:bg-[#090d16] text-[#0f172a] dark:text-[#f8fafc]">
        <AppStateProvider>
          {children}
        </AppStateProvider>
      </body>
    </html>
  );
}
