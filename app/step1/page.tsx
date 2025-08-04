"use client"

import { FormLayout } from "../../src/components/layouts/FormLayout"
import { PersonalInfoForm } from "../../src/components/forms/PersonalInfoForm"

export default function Step1Page() {
  return (
    <FormLayout currentStep={1}>
      <PersonalInfoForm />
    </FormLayout>
  )
}
