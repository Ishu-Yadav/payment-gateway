import amqp from 'amqplib'
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

export const startConsumer = async () => {
  const connection = await amqp.connect(process.env.AMQP_URL as string)
  const channel = await connection.createChannel()

  const queue = 'payment_notifications'
  await channel.assertQueue(queue, { durable: true })

  console.log('Waiting for messages in queue:', queue)

  channel.consume(queue, async (msg) => {
    if (msg) {
      const data = JSON.parse(msg.content.toString())
      console.log('Payment notification received:', data)
      // Yahan email bhej sakte hain — abhi sirf log kar rahe hain

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: 'Payment Notification',
        text: `Payment of ₹${data.amount} from ${data.senderId} to ${data.receiverId} was successful.`
      })

      console.log(`Email bhejo: Payment of ₹${data.amount} from ${data.senderId} to ${data.receiverId}`)
      channel.ack(msg)
    }
  })
}

//iqel rrfr ibbj hopy