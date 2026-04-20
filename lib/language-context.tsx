"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Language = "en" | "ru"

interface Translations {
  // Home
  myTasks: string
  ofCompleted: string
  active: string
  completed: string
  noActiveTasks: string
  noTasksYet: string
  tapToAdd: string
  // Calendar
  calendar: string
  noTasksForDate: string
  sun: string
  mon: string
  tue: string
  wed: string
  thu: string
  fri: string
  sat: string
  // Settings
  settings: string
  theme: string
  light: string
  dark: string
  pink: string
  language: string
  soundNotifications: string
  soundEffects: string
  playSoundsDesc: string
  notifications: string
  remindDueDesc: string
  testMeowSound: string
  surpriseMeow: string
  about: string
  taskManager: string
  version: string
  // Task
  newTask: string
  editTask: string
  taskTitle: string
  whatNeedsDone: string
  dueDate: string
  optional: string
  addTask: string
  saveChanges: string
  taskAdded: string
  taskUpdated: string
  taskCompleted: string
  taskDeleted: string
  overdue: string
  // Nav
  home: string
  // Days/Months
  monday: string
  tuesday: string
  wednesday: string
  thursday: string
  friday: string
  saturday: string
  sunday: string
  january: string
  february: string
  march: string
  april: string
  may: string
  june: string
  july: string
  august: string
  september: string
  october: string
  november: string
  december: string
  sec: string
}

const translations: Record<Language, Translations> = {
  en: {
    myTasks: "My Tasks",
    ofCompleted: "of",
    active: "Active",
    completed: "Completed",
    noActiveTasks: "No active tasks",
    noTasksYet: "No tasks yet",
    tapToAdd: "Tap the + button to add your first task",
    calendar: "Calendar",
    noTasksForDate: "No tasks for this date",
    sun: "Sun",
    mon: "Mon",
    tue: "Tue",
    wed: "Wed",
    thu: "Thu",
    fri: "Fri",
    sat: "Sat",
    settings: "Settings",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    pink: "Pink",
    language: "Language",
    soundNotifications: "Sound & Notifications",
    soundEffects: "Sound Effects",
    playSoundsDesc: "Play sounds for interactions",
    notifications: "Notifications",
    remindDueDesc: "Remind me about due tasks",
    testMeowSound: "Test Meow Sound",
    surpriseMeow: "Random surprise when completing tasks",
    about: "About",
    taskManager: "A beautiful task management app",
    version: "Version",
    newTask: "New Task",
    editTask: "Edit Task",
    taskTitle: "Task Title",
    whatNeedsDone: "What needs to be done?",
    dueDate: "Due Date",
    optional: "optional",
    addTask: "Add Task",
    saveChanges: "Save Changes",
    taskAdded: "Task added!",
    taskUpdated: "Task updated!",
    taskCompleted: "Task completed!",
    taskDeleted: "Task deleted",
    overdue: "Overdue",
    home: "Home",
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    saturday: "Saturday",
    sunday: "Sunday",
    january: "January",
    february: "February",
    march: "March",
    april: "April",
    may: "May",
    june: "June",
    july: "July",
    august: "August",
    september: "September",
    october: "October",
    november: "November",
    december: "December",
    sec: "sec",
  },
  ru: {
    myTasks: "Мои задачи",
    ofCompleted: "из",
    active: "Активные",
    completed: "Завершённые",
    noActiveTasks: "Нет активных задач",
    noTasksYet: "Пока нет задач",
    tapToAdd: "Нажмите + чтобы добавить задачу",
    calendar: "Календарь",
    noTasksForDate: "Нет задач на эту дату",
    sun: "Вс",
    mon: "Пн",
    tue: "Вт",
    wed: "Ср",
    thu: "Чт",
    fri: "Пт",
    sat: "Сб",
    settings: "Настройки",
    theme: "Тема",
    light: "Светлая",
    dark: "Тёмная",
    pink: "Розовая",
    language: "Язык",
    soundNotifications: "Звук и уведомления",
    soundEffects: "Звуковые эффекты",
    playSoundsDesc: "Воспроизводить звуки",
    notifications: "Уведомления",
    remindDueDesc: "Напоминать о задачах",
    testMeowSound: "Тест звука мяу",
    surpriseMeow: "Сюрприз при завершении задач",
    about: "О приложении",
    taskManager: "Красивый менеджер задач",
    version: "Версия",
    newTask: "Новая задача",
    editTask: "Редактировать",
    taskTitle: "Название задачи",
    whatNeedsDone: "Что нужно сделать?",
    dueDate: "Срок выполнения",
    optional: "необязательно",
    addTask: "Добавить",
    saveChanges: "Сохранить",
    taskAdded: "Задача добавлена!",
    taskUpdated: "Задача обновлена!",
    taskCompleted: "Задача завершена!",
    taskDeleted: "Задача удалена",
    overdue: "Просрочено",
    home: "Главная",
    monday: "Понедельник",
    tuesday: "Вторник",
    wednesday: "Среда",
    thursday: "Четверг",
    friday: "Пятница",
    saturday: "Суббота",
    sunday: "Воскресенье",
    january: "Январь",
    february: "Февраль",
    march: "Март",
    april: "Апрель",
    may: "Май",
    june: "Июнь",
    july: "Июль",
    august: "Август",
    september: "Сентябрь",
    october: "Октябрь",
    november: "Ноябрь",
    december: "Декабрь",
    sec: "сек",
  },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  useEffect(() => {
    const stored = localStorage.getItem("todo-language") as Language
    if (stored && (stored === "en" || stored === "ru")) {
      setLanguageState(stored)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("todo-language", lang)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
