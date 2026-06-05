import express, { Request, Response, NextFunction } from 'express'
import dotenv from 'dotenv'
import { authMiddleware } from './middleware/auth'

dotenv.config()

import { createProxyMiddleware } from 'http-proxy-middleware'

const app = express()

// Manual CORS — har response pe headers add karo
app.use((req: Request, res: Response, next: NextFunction) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173')
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200)
  }
  next()
})

app.use("/auth", createProxyMiddleware({
  target: process.env.USER_SERVICE,
  changeOrigin: true,
}))

app.use("/transactions", authMiddleware, createProxyMiddleware({
  target: process.env.TRANSACTION_SERVICE,
  changeOrigin: true,
}))

app.use("/fraud", authMiddleware, createProxyMiddleware({
  target: process.env.FRAUD_SERVICE,
  changeOrigin: true,
}))

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'api-gateway up' })
})

app.listen(process.env.PORT, () => {
  console.log(`API Gateway on port ${process.env.PORT}`)
})