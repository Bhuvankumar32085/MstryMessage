import * as z from "zod";

export const usernameValidation = z
  .string()
  .min(3, "Username must be at least 3 characters long")
  .max(30, "Username must be at most 30 characters long")
  .regex(
    /^[a-zA-Z0-9_]+$/,
    "Username can only contain letters, numbers, and underscores"
  )
  .trim();

export const emailValidation = z.string().email("Invalid email address").trim();

export const passwordValidation = z
  .string()
  .min(6, "Password must be at least 6 characters long")
  .max(100, "Password must be at most 100 characters long")
  .trim();

export const signUpSchemaValidation = z.object({
  username: usernameValidation,
  email: emailValidation,
  password: passwordValidation,
});
