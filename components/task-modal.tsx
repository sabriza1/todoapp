"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Calendar } from "lucide-react"
import type { Task } from "@/lib/task-store"
import { useTasks } from "@/lib/task-store"
import { useSound } from "@/lib/sound-context"
import { useLanguage } from "@/lib/language-context"
import { toast } from "sonner"

interface TaskModalProps {
  isOpen: boolean
  onClose: () => void
  editTask?: Task | null
}

export function TaskModal({ isOpen, onClose, editTask }: TaskModalProps) {
  const { addTask, updateTask } = useTasks()
  const { playClick, playSuccess } = useSound()
  const { t } = useLanguage()

  const [title, setTitle] = useState("")
  const [dueDate, setDueDate] = useState("")

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title)
      setDueDate(editTask.dueDate || "")
    } else {
      setTitle("")
      setDueDate("")
    }
  }, [editTask, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    playSuccess()

    if (editTask) {
      updateTask(editTask.id, {
        title: title.trim(),
        dueDate: dueDate || undefined,
      })
      toast.success(t.taskUpdated, {
        description: title.trim(),
      })
    } else {
      addTask({
        title: title.trim(),
        priority: "medium",
        dueDate: dueDate || undefined,
        completed: false,
      })
      toast.success(t.taskAdded, {
        description: title.trim(),
      })
    }

    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed inset-x-4 top-1/2 z-50 -translate-y-1/2 md:inset-x-auto md:left-1/2 md:w-full md:max-w-md md:-translate-x-1/2"
          >
            <div className="glass-strong rounded-3xl p-5 shadow-2xl">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-foreground">
                  {editTask ? t.editTask : t.newTask}
                </h2>
                <motion.button
                  whileTap={{ scale: 0.85, rotate: -90 }}
                  onClick={() => {
                    playClick()
                    onClose()
                  }}
                  className="rounded-full p-2 text-muted-foreground hover:bg-secondary press-effect"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    {t.taskTitle}
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={t.whatNeedsDone}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-foreground">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    {t.dueDate} ({t.optional})
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <motion.button
                  whileTap={{ scale: 0.97, y: 2 }}
                  type="submit"
                  disabled={!title.trim()}
                  className="w-full rounded-xl bg-primary py-3.5 font-semibold text-primary-foreground shadow-lg glow-primary transition-all disabled:opacity-50 disabled:shadow-none fab-press"
                >
                  {editTask ? t.saveChanges : t.addTask}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}