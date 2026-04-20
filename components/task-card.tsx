"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Check, Pencil, Trash2, Calendar } from "lucide-react"
import { isPast, isToday } from "date-fns"
import type { Task } from "@/lib/task-store"
import { useTasks } from "@/lib/task-store"
import { useSound } from "@/lib/sound-context"
import { useLanguage } from "@/lib/language-context"
import { toast } from "sonner"

interface TaskCardProps {
task: Task
onEdit: (task: Task) => void
index: number
}

export function TaskCard({ task, onEdit, index }: TaskCardProps) {
const { toggleComplete, deleteTask } = useTasks()
const { playClick, playSuccess, playMeow } = useSound()
const { t, language } = useLanguage()

const isOverdue =
task.dueDate &&
isPast(new Date(task.dueDate)) &&
!isToday(new Date(task.dueDate)) &&
!task.completed

const handleComplete = () => {
playSuccess()
toggleComplete(task.id)
if (!task.completed) {
toast.success(t.taskCompleted, {
description: task.title,
})
if (Math.random() < 0.2) {
setTimeout(playMeow, 300)
}
}
}

const handleDelete = () => {
playClick()
deleteTask(task.id)
toast.error(t.taskDeleted, {
description: task.title,
})
}

const handleEdit = () => {
playClick()
onEdit(task)
}

const formatDueDate = () => {
if (!task.dueDate) return null
const date = new Date(task.dueDate)
const formattedDate = date.toLocaleDateString(
language === "ru" ? "ru-RU" : "en-US",
{
month: "short",
day: "numeric",
}
)
if (isOverdue) {
return `${formattedDate} (${t.overdue})`
}
return formattedDate
}

return (
<motion.div
layout
initial={{ opacity: 0, y: 20, scale: 0.95 }}
animate={{ opacity: 1, y: 0, scale: 1 }}
exit={{ opacity: 0, x: -100, scale: 0.9 }}
transition={{
duration: 0.3,
delay: index * 0.05,
layout: { type: "spring", stiffness: 300, damping: 30 },
}}
>
<div
className={`glass rounded-2xl px-4 py-3 card-hover transition-all duration-300 ${
          task.completed ? "opacity-60" : ""
        }`}
> <div className="flex items-center gap-3">

```
      {/* Checkbox */}
      <motion.button
        whileTap={{ scale: 0.8, rotate: -10 }}
        onClick={handleComplete}
        className="shrink-0 press-effect"
      >
        <motion.div
          className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
            task.completed
              ? "border-primary bg-primary glow-primary"
              : "border-primary/40 hover:border-primary hover:bg-primary/5"
          }`}
          variants={{
            checked: { scale: 1.2 },
            unchecked: { scale: 1 },
          }}
          animate={task.completed ? "checked" : "unchecked"}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <AnimatePresence mode="wait">
            {task.completed && (
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 45 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                <Check className="h-3.5 w-3.5 text-primary-foreground" strokeWidth={3} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.button>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <h3
          className={`text-sm font-medium ${
            task.completed
              ? "text-muted-foreground line-through"
              : "text-foreground"
          }`}
        >
          {task.title}
        </h3>

        {task.dueDate && (
          <div className="mt-1 flex items-center gap-1">
            <Calendar className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {formatDueDate()}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-1">
        <motion.button whileTap={{ scale: 0.8 }} onClick={handleEdit}>
          <Pencil className="h-4 w-4" />
        </motion.button>

        <motion.button whileTap={{ scale: 0.8 }} onClick={handleDelete}>
          <Trash2 className="h-4 w-4" />
        </motion.button>
      </div>

    </div>
  </div>
</motion.div>

)
}

