import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FastPaweł | Warsztat samochodowy",
  description: "Mechanika pojazdowa, diagnostyka i serwis samochodowy. Poznaj warsztat FastPaweł i skontaktuj się z nami.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}