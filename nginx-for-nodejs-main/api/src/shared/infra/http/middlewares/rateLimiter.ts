import { NextFunction, Request, Response } from 'express'
import { RateLimiterRedis } from 'rate-limiter-flexible'
import { createClient } from 'redis'

import AppError from '@shared/errors/AppError'

// ⚙️ Criação do cliente Redis (API moderna - redis v4+)
const redisClient = createClient({
  url: `redis://${process.env.REDIS_HOST_LIMITER}:${process.env.REDIS_PORT}`,
  password: process.env.REDIS_PASSWORD || undefined,
})

// 👀 Conecta o cliente Redis (necessário na v4)
redisClient.connect().catch((err) => {
  console.error('Erro ao conectar ao Redis RateLimiter:', err)
})

// ⚡ Configuração do Rate Limiter
const limiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: 'ratelimit',
  points: 5, // número de requisições permitidas
  duration: 1, // por segundo
})

export default async function rateLimiter(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    // Usa IP como chave — com fallback se for indefinido
    const key = req.ip ?? 'unknown_ip'

    await limiter.consume(key)
    next()
  } catch {
    throw new AppError(
      'Too many requests — usuário fazendo muitas requisições',
      429,
    )
  }
}
