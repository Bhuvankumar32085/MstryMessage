import * as z from "zod";

export const signInSchemaValidation = z.object({
  email: z.string().email("Invalid email address").trim(),
  password: z.string(),
});
