import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ClientProviders from "@/components/providers/ClientProviders";
import ShellLayout from "@/components/layout/ShellLayout";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Doccure — Full-Stack Premium Dental Clinic & Specialist Portal",
  description: "Find trusted dental specialists, schedule real-time video consults or clinic visits, and manage your electronic health records. Premium Swiss-standard oral care.",
  keywords: ["doccure", "dental clinic", "cosmetic dentistry", "teeth whitening", "orthodontics", "implants", "karachi dental"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} antialiased scroll-smooth`}>
      <body className="min-h-screen bg-light-gray-bg text-text-primary flex flex-col">
        <ClientProviders>
          <ShellLayout>
            {children}
          </ShellLayout>
        </ClientProviders>
      </body>
    </html>
  );
}
