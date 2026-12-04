import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { AppStateProvider } from "@/components/AppStateProvider";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReelMatch",
  description: "Swipe through movies and decide what to watch tonight.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className="flex min-h-screen flex-col antialiased">
        <AppStateProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">{children}</main>
          <Footer />
        </AppStateProvider>
      </body>
    </html>
  );
}
