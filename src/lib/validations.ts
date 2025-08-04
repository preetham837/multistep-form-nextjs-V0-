export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\d{10}$/
  return phoneRegex.test(phone)
}

export const validatePostalCode = (postalCode: string): boolean => {
  const postalCodeRegex = /^\d{5}$/
  return postalCodeRegex.test(postalCode)
}

export const validateStep1 = (formData: any) => {
  const errors: any = {}

  if (!formData.fullName.trim()) {
    errors.fullName = "Full name is required"
  }

  if (!formData.email.trim()) {
    errors.email = "Email address is required"
  } else if (!validateEmail(formData.email)) {
    errors.email = "Please enter a valid email address"
  }

  if (!formData.phone.trim()) {
    errors.phone = "Phone number is required"
  } else if (!validatePhone(formData.phone)) {
    errors.phone = "Phone number must be exactly 10 digits"
  }

  return { errors, isValid: Object.keys(errors).length === 0 }
}

export const validateStep2 = (formData: any) => {
  const errors: any = {}

  if (!formData.streetAddress.trim()) {
    errors.streetAddress = "Street address is required"
  }

  if (!formData.city.trim()) {
    errors.city = "City is required"
  }

  if (!formData.state.trim()) {
    errors.state = "State/Province is required"
  }

  if (!formData.postalCode.trim()) {
    errors.postalCode = "Postal code is required"
  } else if (!validatePostalCode(formData.postalCode)) {
    errors.postalCode = "Postal code must be exactly 5 digits"
  }

  return { errors, isValid: Object.keys(errors).length === 0 }
}
