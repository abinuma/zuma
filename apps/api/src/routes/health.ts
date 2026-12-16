import { Router, type Router as RouterType } from 'express'
import { healthResponseSchema } from '@zuma/shared'

export const healthRouter: RouterType = Router()

healthRouter.get('/', (_request, response) => {
  const payload = healthResponseSchema.parse({
    status: 'ok',
    service: 'zuma-api',
    timestamp: new Date().toISOString(),
  })
  response.json(payload)
})
