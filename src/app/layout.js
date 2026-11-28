import { Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { AuthProvider } from "@/providers/AuthProvider";
import AppToaster from "@/components/AppToaster";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "PromptCraft | AI Prompt Marketplace",
  description: "Discover, share and manage high-quality AI prompts for ChatGPT, Gemini, Claude, Midjourney and more.",
};

export default function RootLayout({ children }) {
  return (
    // starts dark; ThemeProvider switches to the saved theme right after load
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <Navbar />
            <main className="min-h-[calc(100vh-4.25rem)]">{children}</main>
            <Footer />
            <AppToaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
