import type { Metadata } from "next";
import { Geist } from "@/src/constants/font";
import "./globals.css";
import Footer from "@/src/components/module/Fotter"
import Navbar from "@/src/components/module/Navbar";
import { themeScript } from "@/src/utils/theme";


export const metadata: Metadata = {
  title: "Rubik CFOP",
  description: "Modern CFOP algorithm learning platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The inline script sets the theme class before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#f1f5f9" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${Geist.className} flex min-h-screen flex-col bg-canvas text-fg antialiased`}>
        <Navbar />
        <main className="flex-1 px-4 pb-20 pt-28 sm:pt-32">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
