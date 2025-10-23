import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LaunchDarklyWrapper from "@/components/LaunchDarklyWrapper";

export const metadata: Metadata = {
  title: "Next.js App",
  description: "A basic Next.js application with modern components",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <LaunchDarklyWrapper>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </LaunchDarklyWrapper>
      </body>
    </html>
  );
}
