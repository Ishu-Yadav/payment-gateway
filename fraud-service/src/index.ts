import express from 'express'
import dotenv from 'dotenv'
import fraudRoutes from './routes/fraud'

dotenv.config()

import connect from './db'

const app = express()
app.use(express.json())

app.use('/', fraudRoutes)

connect()

app.get('/health', (req, res) => {
  res.json({ status: 'fraud-service up' })
})

app.listen(process.env.PORT, () => {
  console.log(`Fraud service on port ${process.env.PORT}`)
})

//
//