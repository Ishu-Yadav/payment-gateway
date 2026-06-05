import amqp from 'amqplib'

export const publishPaymentEvent = async (data: {
    senderId: string
    receiverId: string
    amount: number
  }) => {
    const connection = await amqp.connect(process.env.AMQP_URL as string)
    const channel = await connection.createChannel()

    const queue = 'payment_notifications'
    await channel.assertQueue(queue, { durable: true })

    channel.sendToQueue(queue, Buffer.from(JSON.stringify(data)))
    console.log('Payment event published to queue:', data)

    await channel.close()
    await connection.close()
}