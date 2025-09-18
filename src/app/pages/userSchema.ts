// validation/userSchema.ts
import { z } from "zod";

export const userSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters long")
    .max(50, "Name must be under 50 characters"),
  email: z
    .string()
    .email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  image: z
    .any()
    .refine(
      (file) =>
        file instanceof File
          ? ["image/jpeg", "image/png", "image/jpg"].includes(file.type)
          : true, // allow undefined if optional
      { message: "Only .jpg, .jpeg, or .png files are allowed" }
    ),
});

export type UserData = z.infer<typeof userSchema>;
