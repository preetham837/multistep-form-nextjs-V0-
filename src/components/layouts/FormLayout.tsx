"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { ProgressIndicator } from "../shared/ProgressIndicator"
import { DarkModeToggle } from "../shared/DarkModeToggle"

interface FormLayoutProps {
  children: React.ReactNode
  currentStep: number
}

export function FormLayout({ children, currentStep }: FormLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 relative">
      <DarkModeToggle />
      <Card className="w-full max-w-2xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <CardContent className="p-8">
          <ProgressIndicator currentStep={currentStep} />
          {children}
        </CardContent>
      </Card>
    </div>
  )
}
