import type { Metadata, Viewport } from "next"
//import { Inter } from "next/font/google"
import { Toaster } from "sonner"

import { ThemeProvider } from "@/lib/theme-context"
import { TaskProvider } from "@/lib/task-store"
import { SoundProvider } from "@/lib/sound-context"
import { LanguageProvider } from "@/lib/language-context"

import "./globals.css"

// ✅ СТАБИЛЬНЫЙ ШРИФТ
//const inter = Inter({
 // subsets: ["latin"],
 // variable: "--font-inter",
//})

export const metadata: Metadata = {
  title: " ",
  description:
    "A beautiful, premium mobile to-do list app with smooth animations and glassmorphism UI",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "TaskFlow",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#ff007a",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <TaskProvider>
              <SoundProvider>
                <div className="mx-auto min-h-screen max-w-md bg-background">
                  {children}
                </div>

                <Toaster
                  position="top-center"
                  toastOptions={{
                    className: "glass-strong rounded-xl",
                    style: {
                      background: "var(--glass)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid var(--glass-border)",
                    },
                  }}
                />
              </SoundProvider>
            </TaskProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
