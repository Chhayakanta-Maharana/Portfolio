import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chhayakanta Maharana — Portfolio | Full-Stack & AI Engineer",
  description:
    "Editorial portfolio of Chhayakanta Maharana — B.Tech CSE Undergrad, Full-Stack Developer, and AI/Systems Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Montserrat:wght@400;500;600;700;800&family=Noto+Serif+JP:wght@500;700&family=Open+Sans:ital,wght@0,400;0,600;1,400&family=Raleway:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-black antialiased selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  );
}
