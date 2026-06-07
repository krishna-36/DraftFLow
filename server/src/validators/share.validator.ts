import { z } from "zod";

export const shareSchema = z.object({
  email: z.email(),
});