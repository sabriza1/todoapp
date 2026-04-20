"use client"

import { useState } from "react"
import { AnimatePresence } from "framer-motion"

import { BottomNav } from "@/components/bottom-nav"
import { HomeView } from "@/components/home-view"
import { CalendarView } from "@/components/calendar-view"
import { SettingsView } from "@/components/settings-view"

type Tab = "home" | "calendar" | "settings"

export default function Page() {
  const [activeTab, setActiveTab] = useState<Tab>("home")

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-pink-50 to-white">

      <AnimatePresence mode="wait">
        {activeTab === "home" && <HomeView key="home" />}
        {activeTab === "calendar" && <CalendarView key="calendar" />}
        {activeTab === "settings" && <SettingsView key="settings" />}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </main>
  )
}