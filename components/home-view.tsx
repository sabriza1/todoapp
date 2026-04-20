"use client"

import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, ListTodo, CheckCircle2 } from "lucide-react"
import { TaskCard } from "./task-card"
import { TaskModal } from "./task-modal"
import { useTasks, type Task } from "@/lib/task-store"
import { useSound } from "@/lib/sound-context"
import { useLanguage } from "@/lib/language-context"

export function HomeView() {
  const { tasks } = useTasks()
  const { playClick } = useSound()
  const { t, language } = useLanguage()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const activeTasks = useMemo(() => tasks.filter((t) => !t.completed), [tasks])
  const completedTasks = useMemo(() => tasks.filter((t) => t.completed), [tasks])
  const totalTasks = tasks.length
  const completedCount = completedTasks.length

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTask(null)
  }

  const handleOpenAddModal = () => {
    playClick()
    setEditingTask(null)
    setIsModalOpen(true)
  }

  const getDayName = () => {
    const days = language === "ru" 
      ? [t.sunday, t.monday, t.tuesday, t.wednesday, t.thursday, t.friday, t.saturday]
      : [t.sunday, t.monday, t.tuesday, t.wednesday, t.thursday, t.friday, t.saturday]
    return days[currentTime.getDay()]
  }

  const getMonthName = () => {
    const months = language === "ru"
      ? [t.january, t.february, t.march, t.april, t.may, t.june, t.july, t.august, t.september, t.october, t.november, t.december]
      : [t.january, t.february, t.march, t.april, t.may, t.june, t.july, t.august, t.september, t.october, t.november, t.december]
    return months[currentTime.getMonth()]
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString(language === "ru" ? "ru-RU" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-screen flex-col pb-28"
    >
      {/* Compact Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="px-5 pt-4 pb-2"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground">{getDayName()}</p>
            <p className="text-sm font-semibold text-foreground">
              {getMonthName()} {currentTime.getDate()}, {currentTime.getFullYear()}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-xl font-bold text-primary tabular-nums">
              {formatTime(currentTime)}
            </p>
          </div>
        </div>
      </motion.header>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="px-5 pt-2 pb-4"
      >
        <h1 className="text-xl font-bold text-foreground">{t.myTasks}</h1>
        {totalTasks > 0 && (
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            <CheckCircle2 className="h-3 w-3" />
            {completedCount} {t.ofCompleted} {totalTasks} {t.completed.toLowerCase()}
          </p>
        )}
      </motion.div>

      <div className="flex-1 space-y-4 px-4">
        {/* Active Tasks */}
        <section>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-2 flex items-center gap-2 px-1 text-muted-foreground"
          >
            <ListTodo className="h-4 w-4" />
            <span className="text-xs font-medium">{t.active} ({activeTasks.length})</span>
          </motion.div>
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {activeTasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEdit}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </div>
          {activeTasks.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-6 text-center text-muted-foreground"
            >
              <p className="text-sm">{t.noActiveTasks}</p>
            </motion.div>
          )}
        </section>

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <section>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mb-2 flex items-center gap-2 px-1 text-muted-foreground"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span className="text-xs font-medium">{t.completed} ({completedTasks.length})</span>
            </motion.div>
            <div className="space-y-2">
              <AnimatePresence mode="popLayout">
                {completedTasks.map((task, index) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={handleEdit}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </div>
          </section>
        )}

        {/* Empty State */}
        {tasks.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <motion.div 
              className="mb-3 rounded-full bg-primary/10 p-5"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Plus className="h-6 w-6 text-primary" />
            </motion.div>
            <h3 className="text-base font-semibold text-foreground">{t.noTasksYet}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{t.tapToAdd}</p>
          </motion.div>
        )}
      </div>

      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 400, damping: 20 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9, y: 4 }}
        onClick={handleOpenAddModal}
        className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl glow-primary fab-press"
        aria-label={t.addTask}
      >
        <Plus className="h-6 w-6" strokeWidth={2.5} />
      </motion.button>

      <TaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        editTask={editingTask}
      />
    </motion.div>
  )
}