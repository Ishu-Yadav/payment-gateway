import { Router, Request, Response } from 'express'
import FraudLog from '../models/FraudLog'

const  router = Router()

router.post('/check', async (req: Request, res: Response) => {
  const { userId, amount } = req.body
  const flags: string[] = []

  // Rule 1 — amount too high
  if (amount > 100000) {
    flags.push('Amount exceeds ₹1,00,000')
  }

  // Rule 2 — too many transactions in 60 seconds
  const since = new Date(Date.now() - 60 * 1000)
  const recentCount = await FraudLog.countDocuments({
    userId,
    timestamp: { $gte: since }
  })

  if (recentCount >= 3) {
    flags.push('More than 3 transactions in 60 seconds')
  }

  if (flags.length > 0) {
    await FraudLog.create({ userId, reason: flags.join(', '), amount })
    return res.status(200).json({ fraudulent: true, reasons: flags })
  }

  // Log this transaction
  await FraudLog.create({ userId, reason: 'clean', amount })
  res.json({ fraudulent: false })
})

export default router