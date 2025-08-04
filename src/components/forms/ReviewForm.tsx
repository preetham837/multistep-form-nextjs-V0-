"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Check } from "lucide-react"
import { useForm } from "../../contexts/FormContext"
import { useRouter } from "next/navigation"

export function ReviewForm() {
  const { formData, clearFormData } = useForm()
  const router = useRouter()

  const handleBack = () => {
    router.push("/step2")
  }

  const handleSubmit = () => {
    console.log("Form submitted:", formData)
    alert("Form submitted successfully!")

    // Clear form data after successful submission
    clearFormData()

    // Navigate back to homepage
    router.push("/")
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Review & Confirm</h2>
        <p className="text-gray-600 dark:text-gray-300">Review your information before submitting</p>
      </div>

      <div className="space-y-8">
        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Full Name:</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Email:</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Phone:</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.phone}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Address Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Street Address:</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.streetAddress}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">City:</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.city}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">State:</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.state}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Postal Code:</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.postalCode}</p>
            </div>
          </div>
          {formData.bio && (
            <div className="mt-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Bio:</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.bio}</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <Button
          onClick={handleBack}
          variant="outline"
          className="border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 bg-transparent"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <Button
          onClick={handleSubmit}
          className="bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600"
        >
          Submit <Check className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
