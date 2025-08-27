import { AppProvider } from "@/components/ui/provider";
import type { Metadata } from "next";
import { DM_Serif_Display, Raleway } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import ScrollToTop from "@/components/shared/scrollToTop";
import ClientLayout from "@/components/shared/clientLayout";
import { GoogleAnalytics } from "@next/third-parties/google";
import WhatsAppButton from "@/components/shared/whatsappButton";
import "nprogress/nprogress.css";
import { ProgressBar, RouteProgress } from "@/components/shared/progressBar";
import { ActiveDiscountProvider } from "@/features/discount/ActiveDiscountContext";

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
  metadataBase: new URL("https://jennysglow.com"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
    },
  },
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
        <ProgressBar />
        <RouteProgress />
        <AppProvider>
          <ClientLayout>{children}</ClientLayout>
          <Toaster />
          {/* <WhatsAppButton /> */}
          {/* <ScrollToTop /> */}
        </AppProvider>
        {process.env.NODE_ENV === "production" && (
          <script
            type="text/javascript"
            dangerouslySetInnerHTML={{
              __html: `
                var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
                (function(){
                  var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                  s1.async=true;
                  s1.src='https://embed.tawk.to/6899b70431199619260d0d46/1j2c75qki';
                  s1.charset='UTF-8';
                  s1.setAttribute('crossorigin','*');
                  s0.parentNode.insertBefore(s1,s0);
                })();
              `,
            }}
          />
        )}
      </body>
      {process.env.NODE_ENV === "production" && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
      )}
    </html>
  );
}
