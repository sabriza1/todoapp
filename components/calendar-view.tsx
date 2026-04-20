"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from "date-fns"
import { useTasks, type Task } from "@/lib/task-store"
import { useSound } from "@/lib/sound-context"
import { useLanguage } from "@/lib/language-context"
import { TaskCard } from "./task-card"
import { TaskModal } from "./task-modal"

export function CalendarView() {
  const { tasks } = useTasks()
  const { playClick } = useSound()
  const { t, language } = useLanguage()
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const calendarStart = startOfWeek(monthStart)
  const calendarEnd = endOfWeek(monthEnd)
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd })

  const getTasksForDate = (date: Date) => {
    return tasks.filter((task) => {
      if (!task.dueDate) return false
      return isSameDay(new Date(task.dueDate), date)
    })
  }

  const selectedDateTasks = selectedDate ? getTasksForDate(selectedDate) : []

  const handlePrevMonth = () => {
    playClick()
    setCurrentMonth(subMonths(currentMonth, 1))
  }

  const handleNextMonth = () => {
    playClick()
    setCurrentMonth(addMonths(currentMonth, 1))
  }

  const handleDateSelect = (date: Date) => {
    playClick()
    setSelectedDate(isSameDay(date, selectedDate || new Date(0)) ? null : date)
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTask(null)
  }

  const weekdays = [t.sun, t.mon, t.tue, t.wed, t.thu, t.fri, t.sat]

  const getMonthName = () => {
    const months = [t.january, t.february, t.march, t.april, t.may, t.june, t.july, t.august, t.september, t.october, t.november, t.december]
    return months[currentMonth.getMonth()]
  }

  const formatSelectedDate = (date: Date) => {
    const days = [t.sunday, t.monday, t.tuesday, t.wednesday, t.thursday, t.friday, t.saturday]
    const months = [t.january, t.february, t.march, t.april, t.may, t.june, t.july, t.august, t.september, t.october, t.november, t.december]
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-screen flex-col pb-28 pt-4"
    >
      <div className="px-4">
        {/* Month Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center justify-between"
        >
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handlePrevMonth}
            className="rounded-full p-2 text-muted-foreground hover:bg-secondary press-effect"
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.button>
          <h2 className="text-lg font-bold text-foreground">
            {getMonthName()} {currentMonth.getFullYear()}
          </h2>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleNextMonth}
            className="rounded-full p-2 text-muted-foreground hover:bg-secondary press-effect"
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        </motion.div>

        {/* Weekday Headers */}
        <div className="mb-2 grid grid-cols-7 gap-1">
          {weekdays.map((day) => (
            <div
              key={day}
              className="py-1 text-center text-[10px] font-semibold text-muted-foreground"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-2"
        >
          <div className="grid grid-cols-7 gap-1">
            {days.map((day) => {
              const dayTasks = getTasksForDate(day)
              const isSelected = selectedDate && isSameDay(day, selectedDate)
              const isToday = isSameDay(day, new Date())
              const isCurrentMonth = isSameMonth(day, currentMonth)

              return (
                <motion.button
                  key={day.toISOString()}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleDateSelect(day)}
                  className={`relative flex aspect-square flex-col items-center justify-center rounded-lg p-1 transition-all press-effect ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : isToday
                        ? "bg-primary/20 text-primary"
                        : isCurrentMonth
                          ? "text-foreground hover:bg-secondary"
                          : "text-muted-foreground/40"
                  }`}
                >
                  <span className="text-xs font-medium">{day.getDate()}</span>
                  {dayTasks.length > 0 && (
                    <div className="mt-0.5 flex gap-0.5">
                      {dayTasks.slice(0, 3).map((task) => (
                        <div
                          key={task.id}
                          className={`h-1 w-1 rounded-full ${
                            isSelected
                              ? "bg-primary-foreground/70"
                              : task.completed
                                ? "bg-muted-foreground"
                                : "bg-primary"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Selected Date Tasks */}
        <AnimatePresence mode="wait">
          {selectedDate && (
            <motion.div
              key={selectedDate.toISOString()}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4"
            >
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {formatSelectedDate(selectedDate)}
              </h3>
              {selectedDateTasks.length > 0 ? (
                <div className="space-y-2">
                  {selectedDateTasks.map((task, index) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={handleEdit}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <div className="glass rounded-2xl p-5 text-center">
                  <p className="text-sm text-muted-foreground">{t.noTasksForDate}</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        editTask={editingTask}
      />
    </motion.div>
  )
}
