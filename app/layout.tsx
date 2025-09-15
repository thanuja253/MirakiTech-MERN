import "./globals.css";
import type { Metadata } from 'next';
import { Nunito_Sans } from "next/font/google";

// Configure Nunito Sans
const nunito = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "MirakiTech",
  description: "My first Next.js + TypeScript + Tailwind website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={nunito.className}>
        {children}
      </body>
    </html>
  );
}
