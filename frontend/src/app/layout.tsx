import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@/lib/clerk-shim";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TrustHire AI | Elite Recruitment Intelligence",
  description: "AI-powered candidate evaluation and trust scoring platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} bg-slate-950 text-slate-50 antialiased`}>
        <ClerkProvider
          appearance={{
            variables: {
              colorPrimary: "#0ea5e9",
            },
            elements: {
              card: "bg-slate-900 border border-slate-800 text-white",
              headerTitle: "text-white",
              headerSubtitle: "text-slate-400",
              socialButtonsBlockButton: "bg-slate-800 border-slate-700 text-white hover:bg-slate-700",
              formButtonPrimary: "bg-sky-500 hover:bg-sky-600 transition-all",
              footerActionText: "text-slate-400",
              footerActionLink: "text-sky-400 hover:text-sky-300",
            }
          }}
        >
          <TooltipProvider>
            {children}
          </TooltipProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}

