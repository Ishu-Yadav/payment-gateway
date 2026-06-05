import mongoose, { Document, Schema } from 'mongoose' 

export interface ITransaction extends Document {
    senderId : string
    receiverId : string
    amount : number
    status : 'pending' | 'success' | 'failed'
    idempotencyKey : string
    stripePaymentIntentId?: string
}

const transactionSchema : Schema = new mongoose.Schema({
    senderId: { type: String, required: true },
    receiverId: { type: String, required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'success', 'failed'], default: 'pending' },
    idempotencyKey: { type: String, required: true, unique: true },
    stripePaymentIntentId: { type: String }
}, { timestamps: true })

export default mongoose.model<ITransaction>("Transaction", transactionSchema)