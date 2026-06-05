import express from 'express'
import dotenv from 'dotenv'
// dotenv.config()
import transactionRoutes from './routes/transaction'

import connect from './db'

const app = express()
app.use(express.json())
app.use('/', transactionRoutes)
connect()

app.get('/health', (req, res) => {
  res.json({ status: 'transaction-service up' })
})

app.listen(process.env.PORT, () => {
  console.log(`Transaction service on port ${process.env.PORT}`)
})