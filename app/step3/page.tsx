"use client"

import { FormLayout } from "../../src/components/layouts/FormLayout"
import { ReviewForm } from "../../src/components/forms/ReviewForm"

export default function Step3Page() {
  return (
    <FormLayout currentStep={3}>
      <ReviewForm />
    </FormLayout>
  )
}
