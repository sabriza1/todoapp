"use client"

import { createContext, useContext, useEffect, useState, useCallback } from "react"

interface SoundContextType {
  soundEnabled: boolean
  setSoundEnabled: (enabled: boolean) => void
  playClick: () => void
  playSuccess: () => void
  playMeow: () => void
}

const SoundContext = createContext<SoundContextType | undefined>(undefined)

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabledState] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem("todo-sound")
    if (stored !== null) {
      setSoundEnabledState(stored === "true")
    }
  }, [])

  const setSoundEnabled = (enabled: boolean) => {
    setSoundEnabledState(enabled)
    if (mounted) {
      localStorage.setItem("todo-sound", String(enabled))
    }
  }

  const playSound = useCallback((frequency: number, duration: number, type: OscillatorType = "sine") => {
    if (!soundEnabled || !mounted) return
    
    try {
      const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.value = frequency
      oscillator.type = type
      
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)
      
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + duration)
    } catch {
      // Audio not supported
    }
  }, [soundEnabled, mounted])

  const playClick = useCallback(() => {
    playSound(800, 0.05, "square")
  }, [playSound])

  const playSuccess = useCallback(() => {
    if (!soundEnabled || !mounted) return
    
    try {
      const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      const now = audioContext.currentTime
      
      const notes = [523.25, 659.25, 783.99] // C5, E5, G5
      notes.forEach((freq, i) => {
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()
        
        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)
        
        oscillator.frequency.value = freq
        oscillator.type = "sine"
        
        const startTime = now + i * 0.1
        gainNode.gain.setValueAtTime(0.1, startTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2)
        
        oscillator.start(startTime)
        oscillator.stop(startTime + 0.2)
      })
    } catch {
      // Audio not supported
    }
  }, [soundEnabled, mounted])

  const playMeow = useCallback(() => {
    if (!soundEnabled || !mounted) return
    
    try {
      const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      const now = audioContext.currentTime
      
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.setValueAtTime(700, now)
      oscillator.frequency.exponentialRampToValueAtTime(500, now + 0.2)
      oscillator.frequency.exponentialRampToValueAtTime(600, now + 0.3)
      oscillator.type = "sine"
      
      gainNode.gain.setValueAtTime(0.15, now)
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.4)
      
      oscillator.start(now)
      oscillator.stop(now + 0.4)
    } catch {
      // Audio not supported
    }
  }, [soundEnabled, mounted])

  return (
    <SoundContext.Provider
      value={{ soundEnabled, setSoundEnabled, playClick, playSuccess, playMeow }}
    >
      {children}
    </SoundContext.Provider>
  )
}

export function useSound() {
  const context = useContext(SoundContext)
  if (!context) {
    throw new Error("useSound must be used within SoundProvider")
  }
  return context
}
