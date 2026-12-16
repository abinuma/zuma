import { z } from 'zod'

export const localeSchema = z.enum(['en', 'am'])
export type Locale = z.infer<typeof localeSchema>

export const healthResponseSchema = z.object({
  status: z.literal('ok'),
  service: z.literal('zuma-api'),
  timestamp: z.string(),
})
export type HealthResponse = z.infer<typeof healthResponseSchema>

export const apiErrorSchema = z.object({
  error: z.object({ code: z.string(), message: z.string(), details: z.unknown().optional() }),
})
export type ApiError = z.infer<typeof apiErrorSchema>
