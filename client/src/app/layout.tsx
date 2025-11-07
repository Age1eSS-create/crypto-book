import React from "react"
import { Montserrat } from 'next/font/google';
import { Header } from "../components/Header/Header"
import "./globals.scss"

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-montserrat',
});

export default function RootLayout({
    children,
  }: {
    children: React.ReactNode
  }) {
    return (
      <html lang="en" className={montserrat.className}>
        <body>
            <Header />
            <div className="container">
                <main>
                    {children}
                </main>
            </div>
        </body>
      </html>
    )
  }