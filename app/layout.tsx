import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Providers } from "./providers";



export const metadata: Metadata = {
  title: "ESSA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
            <main className="main-container">
              {children}
            </main>
          <Footer />
        </Providers>  
      </body>
    </html>
  );
}
