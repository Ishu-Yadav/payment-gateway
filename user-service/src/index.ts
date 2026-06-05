import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connect from './db'
import authRoutes from './routes/auth'

dotenv.config()


const app = express()
app.use(express.json())
app.use('/', authRoutes)
app.use(cors({
  origin: '*'
}))
connect()

app.get('/health', (req, res) => {
  res.json({ status: 'user-service up' })
})

app.listen(process.env.PORT, () => {
  console.log(`User service on port ${process.env.PORT}`)
})