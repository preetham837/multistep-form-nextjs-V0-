"use client"

import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "../../contexts/ThemeContext"

export function DarkModeToggle() {
  const { darkMode, toggleDarkMode } = useTheme()

  return (
    <div className="absolute top-4 right-4">
      <Button
        onClick={toggleDarkMode}
        variant="outline"
        size="icon"
        className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
      >
        {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
    </div>
  )
}
