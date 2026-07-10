// app/layout.tsx

import React from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";
import PageLoader from "@/components/PageLoader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Habibur | Portfolio",
  description: "Software Engineer & Full-Stack Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex items-center justify-center bg-bg-main text-txt-muted font-sans p-0 sm:p-4 lg:p-12 relative overflow-x-hidden">
        <PageLoader />

        <div
          id="main-content"
          className="transition-opacity duration-500 opacity-0 w-full"
        >
          <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
        </div>

        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (sessionStorage.getItem('hasVisited')) {
                document.getElementById('main-content').style.opacity = '1';
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
