import "./globals.css";
import type { ReactNode } from "react";
import ClientProviders from "./providers";

export const metadata = {
  title: "Next.js + MongoDB + NextAuth",
  description: "Demo app"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
