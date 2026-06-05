import mongoose, { Document } from 'mongoose'

export interface IFraudLog extends Document {
  userId: string
  reason: string
  amount: number
  timestamp: Date
}

const fraudLogSchema = new mongoose.Schema<IFraudLog>({
  userId: { type: String, required: true },
  reason: { type: String, required: true },
  amount: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
})

export default mongoose.model<IFraudLog>('FraudLog', fraudLogSchema)