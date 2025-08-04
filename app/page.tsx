"use client"

import { Button } from "@/components/ui/button"
import { DarkModeToggle } from "../src/components/shared/DarkModeToggle"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()

  const handleGetStarted = () => {
    router.push("/step1")
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 relative">
      <DarkModeToggle />
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Welcome to Our Platform</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">Join us today with our simple signup process</p>
        <Button
          onClick={handleGetStarted}
          size="lg"
          className="bg-gray-800 hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600"
        >
          Get Started
        </Button>
      </div>
    </div>
  )
}
