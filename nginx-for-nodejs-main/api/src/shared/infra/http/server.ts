import { config } from 'dotenv'
import 'es6-shim'
import 'reflect-metadata'
import 'express-async-errors'
import swaggerUi from 'swagger-ui-express'
import swaggerFile from '../../../swagger.json'
import { errors } from 'celebrate'
import cors from 'cors'
import express, { NextFunction, Request, Response } from 'express'
import '@shared/container'
import { postgres } from '@shared/infra/prisma/lib/prismaClient'
import uploadConfig from '@config/upload'
import AppError from '@shared/errors/AppError'
// import rateLimiter from './middlewares/rateLimiter'
import routes from './routes'

const processId = process.pid
process.env.NODE_ENV === 'test' ? config({ path: '.env.test' }) : config()

const app = express()
app.use(cors())
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile))
app.use(express.json())
app.use('/files', express.static(uploadConfig.uploadsFolder))
// app.use(rateLimiter)
app.use(routes)
app.use(errors())

app.use((err: any, req: Request, res: Response, _: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode || 400).json({
      status: 'error',
      message: err.message,
    })
  }
  console.error(err)
  return res.status(500).json({
    status: 'error',
    message: 'Internal server error or unauthenticated',
  })
})

const server = app.listen(process.env.API_PORT, () => {
  console.log(
    `🔥 API BACKEND INICIADA NA PORTA ${process.env.API_PORT}, processo ${processId} 🚀⭐️`,
  )
})

// graceful shutdown
async function handleClosePostGres() {
  await postgres.$disconnect()
}

function gracefulShutdown(event: string) {
  return (code: any) => {
    console.log(`${event} received! with ${code}`)
    server.close(async () => {
      console.log('HTTP server closed 🙅❌')
      console.log('DB connection closed 🙅❌')
      await handleClosePostGres()

        process.exit(typeof code === 'number' ? code : 0)
    })
  }
}

process.on('SIGINT', gracefulShutdown('SIGINT'))
process.on('SIGTERM', gracefulShutdown('SIGTERM'))
process.on('exit', code => console.log('exit signal received 👎🚦', code))
