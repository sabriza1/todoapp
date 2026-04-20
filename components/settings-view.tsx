"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Sun, Moon, Sparkles, Volume2, VolumeX, Bell, BellOff, Cat, Languages } from "lucide-react"
import { useTheme } from "@/lib/theme-context"
import { useSound } from "@/lib/sound-context"
import { useLanguage, type Language } from "@/lib/language-context"

export function SettingsView() {
  const { theme, setTheme } = useTheme()
  const { soundEnabled, setSoundEnabled, playClick, playMeow } = useSound()
  const { language, setLanguage, t } = useLanguage()
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("todo-notifications")
    if (stored !== null) {
      setNotificationsEnabled(stored === "true")
    }
  }, [])

  const handleNotificationToggle = () => {
    playClick()
    const newValue = !notificationsEnabled
    setNotificationsEnabled(newValue)
    localStorage.setItem("todo-notifications", String(newValue))
  }

  const handleSoundToggle = () => {
    playClick()
    setSoundEnabled(!soundEnabled)
  }

  const handleThemeChange = (newTheme: "light" | "dark" | "pink") => {
    playClick()
    setTheme(newTheme)
  }

  const handleLanguageChange = (newLang: Language) => {
    playClick()
    setLanguage(newLang)
  }

  const handleMeowTest = () => {
    playMeow()
  }

  const themes = [
    { id: "light" as const, label: t.light, icon: Sun },
    { id: "dark" as const, label: t.dark, icon: Moon },
    { id: "pink" as const, label: t.pink, icon: Sparkles },
  ]

  const languages = [
    { id: "en" as Language, label: "English", flag: "EN" },
    { id: "ru" as Language, label: "Русский", flag: "RU" },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pb-28 pt-6"
    >
      <div className="px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-xl font-bold text-foreground"
        >
          {t.settings}
        </motion.h1>

        {/* Language Selection */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-5"
        >
          <h2 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Languages className="h-4 w-4" />
            {t.language}
          </h2>
          <div className="glass rounded-2xl p-3">
            <div className="grid grid-cols-2 gap-2">
              {languages.map((lang) => (
                <motion.button
                  key={lang.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleLanguageChange(lang.id)}
                  className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 transition-all press-effect ${
                    language === lang.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  <span className="text-xs font-bold">{lang.flag}</span>
                  <span className="text-sm font-medium">{lang.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Theme Selection */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-5"
        >
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.theme}
          </h2>
          <div className="glass rounded-2xl p-3">
            <div className="grid grid-cols-3 gap-2">
              {themes.map((thm) => (
                <motion.button
                  key={thm.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleThemeChange(thm.id)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl p-3 transition-all press-effect ${
                    theme === thm.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  <thm.icon className="h-5 w-5" />
                  <span className="text-xs font-medium">{thm.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Sound & Notifications */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-5"
        >
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.soundNotifications}
          </h2>
          <div className="glass space-y-1 rounded-2xl p-2">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleSoundToggle}
              className="flex w-full items-center justify-between rounded-xl p-3 transition-colors hover:bg-secondary/50 press-effect"
            >
              <div className="flex items-center gap-3">
                {soundEnabled ? (
                  <Volume2 className="h-5 w-5 text-primary" />
                ) : (
                  <VolumeX className="h-5 w-5 text-muted-foreground" />
                )}
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground">{t.soundEffects}</p>
                  <p className="text-xs text-muted-foreground">{t.playSoundsDesc}</p>
                </div>
              </div>
              <div
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  soundEnabled ? "bg-primary" : "bg-secondary"
                }`}
              >
                <motion.div
                  layout
                  className="absolute top-1 h-4 w-4 rounded-full bg-white shadow"
                  animate={{ left: soundEnabled ? "calc(100% - 20px)" : "4px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </div>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleNotificationToggle}
              className="flex w-full items-center justify-between rounded-xl p-3 transition-colors hover:bg-secondary/50 press-effect"
            >
              <div className="flex items-center gap-3">
                {notificationsEnabled ? (
                  <Bell className="h-5 w-5 text-primary" />
                ) : (
                  <BellOff className="h-5 w-5 text-muted-foreground" />
                )}
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground">{t.notifications}</p>
                  <p className="text-xs text-muted-foreground">{t.remindDueDesc}</p>
                </div>
              </div>
              <div
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  notificationsEnabled ? "bg-primary" : "bg-secondary"
                }`}
              >
                <motion.div
                  layout
                  className="absolute top-1 h-4 w-4 rounded-full bg-white shadow"
                  animate={{ left: notificationsEnabled ? "calc(100% - 20px)" : "4px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </div>
            </motion.button>

            {soundEnabled && (
              <motion.button
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleMeowTest}
                className="flex w-full items-center gap-3 rounded-xl p-3 transition-colors hover:bg-secondary/50 press-effect"
              >
                <Cat className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground">{t.testMeowSound}</p>
                  <p className="text-xs text-muted-foreground">{t.surpriseMeow}</p>
                </div>
              </motion.button>
            )}
          </div>
        </motion.section>

        {/* About */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.about}
          </h2>
          <div className="glass rounded-2xl p-5 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
              <Sparkles className="h-7 w-7 text-primary-foreground" />
            </div>
            <h3 className="text-base font-bold text-foreground">TaskFlow</h3>
            <p className="mt-1 text-xs text-muted-foreground">{t.taskManager}</p>
            <p className="mt-3 text-xs text-muted-foreground">{t.version} 1.0.0</p>
          </div>
        </motion.section>
      </div>
    </motion.div>
  )
}
