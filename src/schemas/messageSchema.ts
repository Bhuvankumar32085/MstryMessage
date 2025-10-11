import * as z from "zod";

export const messageSchemaValidation = z.object({
 content: z.string().min(1, "Message content cannot be empty").max(300, "Message content is too long").trim(),
});
