export interface FormData {
  fullName: string
  email: string
  phone: string
  streetAddress: string
  city: string
  state: string
  postalCode: string
  bio: string
}

export interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
  streetAddress?: string
  city?: string
  state?: string
  postalCode?: string
}

export interface FormContextType {
  formData: FormData
  errors: FormErrors
  updateFormData: (field: keyof FormData, value: string) => void
  setErrors: (errors: FormErrors) => void
  clearErrors: () => void
  clearFormData: () => void
}

export interface ThemeContextType {
  darkMode: boolean
  toggleDarkMode: () => void
}
