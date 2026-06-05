import { Router } from 'express';
import Transaction from '../model/Transaction';
import { publishPaymentEvent } from '../publisher';
import axios from 'axios';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

const router = Router()

router.post("/pay", async (req, res) => {
    try{
        const { senderId, receiverId, amount, idempotencyKey } = req.body;

        const existing = await Transaction.findOne({ idempotencyKey })

        if(existing) {
            return res.json({
                message: "Transaction already processed",
                transaction: existing
            })
        }

        const fraudResponse = await axios.post(`${process.env.FRAUD_SERVICE}/check`, {
            userId: senderId,
            amount
        })

        if (fraudResponse.data.fraudulent) {
            return res.status(400).json({ message: "Fraudulent transaction detected", reasons: fraudResponse.data.reasons })
        }

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount * 100,
            currency: 'inr',
            metadata: { 
                userId: senderId,
                receiverId: receiverId,
                idempotencyKey
            }
        });

        const transaction = await Transaction.create({
            senderId,
            receiverId,
            amount, 
            idempotencyKey,
            status: "success",
            stripePaymentIntentId: paymentIntent.id
        })

        await publishPaymentEvent({ senderId, receiverId, amount })

        res.status(201).json({
            message: "Transaction successful",
            transaction
        })

    } catch (error) {
        console.error('Payment error:', error)
        res.status(500).json({ message: "Payment failed" })
    }
})

router.get("/history/:userId", async (req, res) => {
    try {
        const transactions = await Transaction.find({
            $or: [
                { senderId: req.params.userId },
                { receiverId: req.params.userId }
            ]
        })
        res.json({ transactions })
    } catch (error) {
        res.status(500).json({ message: "Error fetching transaction history" })
    }
})

export default router