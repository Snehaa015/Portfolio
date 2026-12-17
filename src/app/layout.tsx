import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sneha Gawande — Software Engineer | Full Stack Developer",
  description:
    "Portfolio of Sneha Gawande, Software Engineer & Full Stack Developer specializing in React.js, Next.js, Node.js, Express.js, databases, and AI-integrated web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="scroll-smooth antialiased"
    >
      <body className="min-h-screen bg-[#EFECE6] text-[#141612] selection:bg-[#141612] selection:text-[#FAF8F5]">
        {children}
      </body>
    </html>
  );
}
