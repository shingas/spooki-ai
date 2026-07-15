import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const clerkAppearance = {
  baseTheme: dark,
  variables: {
    colorPrimary: "var(--color-accent-primary)",
    colorText: "var(--color-text-primary)",
    colorBackground: "var(--color-bg-surface)",
    colorInputBackground: "var(--color-bg-elevated)",
    colorInputText: "var(--color-text-primary)",
    colorTextSecondary: "var(--color-text-secondary)",
    colorDanger: "var(--color-state-error)",
    borderRadius: "var(--radius)",
  },
};

export const metadata: Metadata = {
  title: "Spooki AI",
  description: "Collaborative system design workspace",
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
      <body className="flex min-h-full flex-col">
        <ClerkProvider appearance={clerkAppearance}>{children}</ClerkProvider>
      </body>
    </html>
  );
}
