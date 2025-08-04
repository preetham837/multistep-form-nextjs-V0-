"use client"

import { Check } from "lucide-react"

interface ProgressIndicatorProps {
  currentStep: number
}

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((step, index) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
              index < currentStep - 1
                ? "bg-green-500"
                : index === currentStep - 1
                  ? "bg-blue-600"
                  : "bg-gray-300 dark:bg-gray-600"
            }`}
          >
            {index < currentStep - 1 ? <Check className="w-5 h-5" /> : step}
          </div>
          {index < 2 && (
            <div
              className={`w-16 h-1 mx-2 ${index < currentStep - 1 ? "bg-green-500" : "bg-gray-300 dark:bg-gray-600"}`}
            />
          )}
        </div>
      ))}
    </div>
  )
}
