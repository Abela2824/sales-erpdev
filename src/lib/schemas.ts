import { z } from "zod";

export const companySettingsSchema = z.object({
  companyName: z.string().min(1, "Company name is required").max(100),
  taxId: z.string().min(1, "Tax ID is required").max(50),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone number must be at least 7 characters"),
  address: z.string().min(1, "Address is required").max(200),
});

export const fiscalYearSchema = z.object({
  fiscalYearStart: z.string().min(1, "Fiscal year start is required"),
  currency: z.string().min(1, "Currency is required").max(10),
});

export const securitySchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmNewPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  });

export const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(50),
  lastName: z.string().min(1, "Last name is required").max(50),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Phone number must be at least 7 characters"),
  bio: z.string().max(500, "Bio must be 500 characters or less").optional(),
  officeLocation: z.string().max(100).optional(),
  extension: z.string().max(20).optional(),
});

export type CompanySettingsFormData = z.infer<typeof companySettingsSchema>;
export type FiscalYearFormData = z.infer<typeof fiscalYearSchema>;
export type SecurityFormData = z.infer<typeof securitySchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;
