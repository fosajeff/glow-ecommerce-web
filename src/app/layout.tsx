import { AppProvider } from "@/components/ui/provider";
import type { Metadata } from "next";
import { DM_Serif_Display, Geist, Geist_Mono, Raleway } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";
import ScrollToTop from "@/components/shared/scrollToTop";

const dm_serif_display = DM_Serif_Display({
  variable: "--font-dm-serif-display",
  subsets: ["latin"],
  weight: "400",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JENNY'S GLOW",
  description: "Refining Beauty!",
  icons: {
    icon: "favicon.svg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body className={`${dm_serif_display.variable} ${raleway.variable}`}>
        <AppProvider>
          {children}
          <Toaster />
          <ScrollToTop />
        </AppProvider>
      </body>
    </html>
  );
}
