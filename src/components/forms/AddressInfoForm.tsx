"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useForm } from "../../contexts/FormContext"
import { validateStep2 } from "../../lib/validations"
import { useRouter } from "next/navigation"

export function AddressInfoForm() {
  const { formData, errors, updateFormData, setErrors, clearErrors } = useForm()
  const router = useRouter()

  const handleNext = () => {
    const { errors: validationErrors, isValid } = validateStep2(formData)

    if (!isValid) {
      setErrors(validationErrors)
      return
    }

    clearErrors()
    router.push("/step3")
  }

  const handleBack = () => {
    router.push("/step1")
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Additional Information</h2>
        <p className="text-gray-600 dark:text-gray-300">Add your address and profile details</p>
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="streetAddress" className="text-base font-medium text-gray-900 dark:text-white">
            Street Address <span className="text-red-500">*</span>
          </Label>
          <Input
            id="streetAddress"
            placeholder="Enter your street address"
            value={formData.streetAddress}
            onChange={(e) => updateFormData("streetAddress", e.target.value)}
            className={`mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 ${errors.streetAddress ? "border-red-500" : ""}`}
          />
          {errors.streetAddress && <p className="text-red-500 text-sm mt-1">{errors.streetAddress}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="city" className="text-base font-medium text-gray-900 dark:text-white">
              City <span className="text-red-500">*</span>
            </Label>
            <Input
              id="city"
              placeholder="Enter your city"
              value={formData.city}
              onChange={(e) => updateFormData("city", e.target.value)}
              className={`mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 ${errors.city ? "border-red-500" : ""}`}
            />
            {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
          </div>

          <div>
            <Label htmlFor="state" className="text-base font-medium text-gray-900 dark:text-white">
              State/Province <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.state} onValueChange={(value) => updateFormData("state", value)}>
              <SelectTrigger
                className={`mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white ${errors.state ? "border-red-500" : ""}`}
              >
                <SelectValue placeholder="Select your state" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                <SelectItem
                  value="california"
                  className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  California
                </SelectItem>
                <SelectItem
                  value="texas"
                  className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  Texas
                </SelectItem>
                <SelectItem
                  value="florida"
                  className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  Florida
                </SelectItem>
                <SelectItem
                  value="newyork"
                  className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  New York
                </SelectItem>
                <SelectItem
                  value="hawaii"
                  className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  Hawaii
                </SelectItem>
                <SelectItem
                  value="other"
                  className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  Other
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
          </div>
        </div>

        <div>
          <Label htmlFor="postalCode" className="text-base font-medium text-gray-900 dark:text-white">
            Postal Code <span className="text-red-500">*</span>
          </Label>
          <Input
            id="postalCode"
            placeholder="Enter your postal code"
            value={formData.postalCode}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "")
              if (value.length <= 5) {
                updateFormData("postalCode", value)
              }
            }}
            className={`mt-2 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 ${errors.postalCode ? "border-red-500" : ""}`}
            maxLength={5}
          />
          {errors.postalCode && <p className="text-red-500 text-sm mt-1">{errors.postalCode}</p>}
        </div>

        <div>
          <Label htmlFor="bio" className="text-base font-medium text-gray-900 dark:text-white">
            Bio/Profile Information
          </Label>
          <Textarea
            id="bio"
            placeholder="Tell us a bit about yourself..."
            value={formData.bio}
            onChange={(e) => updateFormData("bio", e.target.value)}
            className="mt-2 min-h-[100px] bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
          />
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
        <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600">
          Next <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
