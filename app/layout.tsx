import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yichen Zhu | Engineering Portfolio",
  description: "Engineering projects, research and professional experience in electrical and electronic engineering, modelling and optimisation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
