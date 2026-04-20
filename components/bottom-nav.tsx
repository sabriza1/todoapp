"use client"

import { motion } from "framer-motion"
import { Home, Calendar, Settings } from "lucide-react"
import { useSound } from "@/lib/sound-context"
import { useLanguage } from "@/lib/language-context"

type Tab = "home" | "calendar" | "settings"

interface BottomNavProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { playClick } = useSound()
  const { t } = useLanguage()

  const tabs = [
    { id: "home" as Tab, icon: Home, label: t.home },
    { id: "calendar" as Tab, icon: Calendar, label: t.calendar },
    { id: "settings" as Tab, icon: Settings, label: t.settings },
  ]

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.2 }}
      className="fixed bottom-0 left-0 right-0 z-50 glass-nav safe-bottom"
    >
      <div className="mx-auto max-w-md">
        <div className="relative flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.9, y: 2 }}
                onClick={() => {
                  playClick()
                  onTabChange(tab.id)
                }}
                className="relative z-10 flex flex-col items-center gap-0.5 px-6 py-2 press-effect"
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.1 : 1,
                    y: isActive ? -1 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <tab.icon
                    className={`h-5 w-5 transition-all duration-300 ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </motion.div>
                <motion.span
                  animate={{
                    opacity: isActive ? 1 : 0.7,
                    fontWeight: isActive ? 600 : 500,
                  }}
                  className={`text-[10px] transition-colors duration-300 ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {tab.label}
                </motion.span>
                
                {isActive && (
                  <motion.div
                    layoutId="activeDot"
                    className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-primary"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}
