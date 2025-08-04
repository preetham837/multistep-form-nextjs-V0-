"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { FormData, FormErrors, FormContextType } from "../lib/types"

const FormContext = createContext<FormContextType | undefined>(undefined)

const initialFormData: FormData = {
  fullName: "",
  email: "",
  phone: "",
  streetAddress: "",
  city: "",
  state: "",
  postalCode: "",
  bio: "",
}

export function FormProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<FormData>(() => {
    // Load from localStorage on initialization
    if (typeof window !== "undefined") {
      const savedData = localStorage.getItem("multistep-form-data")
      if (savedData) {
        try {
          return JSON.parse(savedData)
        } catch (error) {
          console.error("Error parsing saved form data:", error)
        }
      }
    }
    return initialFormData
  })
  const [errors, setErrors] = useState<FormErrors>({})

  // Save to localStorage whenever formData changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("multistep-form-data", JSON.stringify(formData))
    }
  }, [formData])

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const clearErrors = () => {
    setErrors({})
  }

  const clearFormData = () => {
    setFormData(initialFormData)
    if (typeof window !== "undefined") {
      localStorage.removeItem("multistep-form-data")
    }
  }

  return (
    <FormContext.Provider
      value={{
        formData,
        errors,
        updateFormData,
        setErrors,
        clearErrors,
        clearFormData,
      }}
    >
      {children}
    </FormContext.Provider>
  )
}

export function useForm() {
  const context = useContext(FormContext)
  if (context === undefined) {
    throw new Error("useForm must be used within a FormProvider")
  }
  return context
}
