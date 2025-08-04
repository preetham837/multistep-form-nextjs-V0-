import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { FormProvider } from "../src/contexts/FormContext"
import { ThemeProvider } from "../src/contexts/ThemeContext"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Multi-Step Form",
  description: "A beautiful multi-step form with validation and dark mode",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <FormProvider>{children}</FormProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
