import cors from 'cors'
import express, { type Express } from 'express'
import helmet from 'helmet'
import { pinoHttp } from 'pino-http'
import { env } from './config/env.js'
import { healthRouter } from './routes/health.js'

export const app: Express = express()

app.disable('x-powered-by')
app.use(helmet())
app.use(cors({ origin: [env.CLIENT_ORIGIN, env.ADMIN_ORIGIN] }))
app.use(express.json({ limit: '1mb' }))
app.use(pinoHttp())

app.get('/', (_request, response) => response.json({ name: 'zuma-api', version: '0.1.0' }))
app.use('/api/v1/health', healthRouter)

app.use((_request, response) => {
  response.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' } })
})
