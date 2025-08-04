"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight } from "lucide-react"
import { useForm } from "../../contexts/FormContext"
import { validateStep1 } from "../../lib/validations"
import { useRouter } from "next/navigation"

export function PersonalInfoForm() {
  const { formData, errors, updateFormData, setErrors, clearErrors } = useForm()
  const router = useRouter()

  const handleNext = () => {
    const { errors: validationErrors, isValid } = validateStep1(formData)

    if (!isValid) {
      setErrors(validationErrors)
      return
    }

    clearErrors()
    router.push("/step2")
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Personal Information</h2>
        <p className="text-gray-600 dark:text-gray-300">Please provide your basic information to get started</p>
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="fullName" className="text-base font-medium text-gray-900 dark:text-white">
            Full Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={(e) => updateFormData("fullName", e.target.value)}
            className={`mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 ${errors.fullName ? "border-red-500" : ""}`}
          />
          {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <Label htmlFor="email" className="text-base font-medium text-gray-900 dark:text-white">
            Email Address <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={(e) => updateFormData("email", e.target.value)}
            className={`mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 ${errors.email ? "border-red-500" : ""}`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <Label htmlFor="phone" className="text-base font-medium text-gray-900 dark:text-white">
            Phone Number <span className="text-red-500">*</span>
          </Label>
          <Input
            id="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "")
              if (value.length <= 10) {
                updateFormData("phone", value)
              }
            }}
            className={`mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 ${errors.phone ? "border-red-500" : ""}`}
            maxLength={10}
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>
      </div>

      <div className="flex justify-end mt-8">
        <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600">
          Next <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
