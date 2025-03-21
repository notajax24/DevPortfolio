import { ThemeProvider } from "next-themes";
import "./global.css";
import React from "react";

export const metadata = {
  title: "Portfolio",
  description: "Ajay Jachak portfolio ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
