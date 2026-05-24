import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "DevPulse — Issue Tracker",
  description:
    "A collaborative platform for software teams to report bugs, suggest features, and coordinate resolutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#09090b]">
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-zinc-800/60 py-6 mt-auto">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
                <span className="text-zinc-600 text-sm font-mono">
                  DevPulse v1.0
                </span>
                <span className="text-zinc-700 text-xs">
                  Built with Next.js &amp; Express
                </span>
              </div>
            </footer>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
