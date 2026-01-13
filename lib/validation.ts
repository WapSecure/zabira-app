import { z } from 'zod'

export const signUpSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string()
    .min(8, 'Must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Must contain at least one number')
    .regex(/[!@#$%^&*()_+{}]/, 'Must contain at least one special character'),
  referralCode: z.string().optional(),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: 'You must accept the terms and conditions',
  }),
})

// Create a strict phone schema with required countryCode
export const phoneSchema = z.object({
  phoneNumber: z.string()
    .min(10, 'Enter valid phone number')
    .regex(/^[0-9]+$/, 'Phone number must contain only digits'),
  countryCode: z.string().min(1, 'Country code is required'),
})

// Use the inferred type
export type PhoneFormData = z.infer<typeof phoneSchema>
export type SignUpFormData = z.infer<typeof signUpSchema>