import type { Metadata } from "next";
import "./globals.css";
import { ChatProvider } from "@/contexts/ChatContext";

export const metadata: Metadata = {
  title: "LLM Interface",
  description: "A minimalist chat interface for Claude AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ChatProvider>{children}</ChatProvider>
      </body>
    </html>
  );
}
