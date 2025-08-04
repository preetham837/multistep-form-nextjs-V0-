"use client"

import { FormLayout } from "../../src/components/layouts/FormLayout"
import { AddressInfoForm } from "../../src/components/forms/AddressInfoForm"

export default function Step2Page() {
  return (
    <FormLayout currentStep={2}>
      <AddressInfoForm />
    </FormLayout>
  )
}
