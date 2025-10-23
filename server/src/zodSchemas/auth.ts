import {z} from 'zod'

export const registerSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const OtpSchema= z.object({
    email:z.string().email("Enter a  valid email")
    });
    

export const LoginSchema = z.object({
    email:z.string().email("Enter a valid email"),
    password:z.string().min(6,"password must be of 6 digits"),
    otp:z.string().min(6,"Enter 6 digit otp")
})
export type RegisterInput = z.infer<typeof registerSchema>