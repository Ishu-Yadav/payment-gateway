import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

import { startConsumer } from './consumer'

const app = express()
app.use(express.json())

startConsumer()

app.get('/health', (req, res) => {
  res.json({ status: 'notification-service up' })
})

app.listen(process.env.PORT, () => {
  console.log(`Notification service on port ${process.env.PORT}`)
})