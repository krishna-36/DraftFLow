import { z } from "zod";

export const createDocumentSchema = z.object({
  title: z.string().min(1).max(100),
});

export const renameDocumentSchema = z.object({
  title: z.string().min(1).max(100),
});

export const updateContentSchema = z.object({
  content: z.string(),
});