import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function Pay() {
  const [receiverId, setReceiverId] = useState('')
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const senderId = localStorage.getItem('userId')

  const handlePay = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const idempotencyKey = `${senderId}-${receiverId}-${Date.now()}`
      const res = await api.post('/transactions/pay', {
        senderId,
        receiverId,
        amount: Number(amount),
        idempotencyKey
      })
      setResult(res.data)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Transaction failed')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#060608] text-white" style={{fontFamily: "'DM Mono', monospace"}}>
      <nav className="border-b border-white/5 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 bg-emerald-400 rotate-45" />
          <span className="font-bold tracking-[0.2em] uppercase text-sm">Paygate</span>
        </div>
        <button onClick={() => navigate('/')} className="text-zinc-400 hover:text-white text-xs uppercase tracking-widest transition-colors">← Back</button>
      </nav>

      <div className="max-w-lg mx-auto px-8 py-16">
        <div className="mb-12">
          <p className="text-zinc-600 text-xs uppercase tracking-widest mb-2">Transfer</p>
          <h1 className="text-4xl font-black tracking-tight">Send Money</h1>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-zinc-500 text-xs uppercase tracking-widest mb-2 block">From</label>
            <div className="border border-white/10 px-4 py-3 text-zinc-400 text-sm">{senderId}</div>
          </div>

          <div>
            <label className="text-zinc-500 text-xs uppercase tracking-widest mb-2 block">To (Receiver ID)</label>
            <input
              value={receiverId}
              onChange={e => setReceiverId(e.target.value)}
              placeholder="user2"
              className="w-full bg-transparent border border-white/10 hover:border-white/20 focus:border-emerald-400/60 px-4 py-3 text-white placeholder-zinc-700 focus:outline-none transition-colors text-sm"
            />
          </div>

          <div>
            <label className="text-zinc-500 text-xs uppercase tracking-widest mb-2 block">Amount (₹)</label>
            <input
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="500"
              type="number"
              className="w-full bg-transparent border border-white/10 hover:border-white/20 focus:border-emerald-400/60 px-4 py-3 text-white placeholder-zinc-700 focus:outline-none transition-colors text-sm"
            />
          </div>
        </div>

        {error && (
          <div className="mt-6 border border-red-400/20 bg-red-400/5 p-4">
            <p className="text-red-400 text-xs font-mono">⚠ {error}</p>
          </div>
        )}

        {result && (
          <div className="mt-6 border border-emerald-400/20 bg-emerald-400/5 p-4">
            <p className="text-emerald-400 text-xs font-mono mb-1">✓ Transaction Successful</p>
            <p className="text-zinc-400 text-xs">ID: {result.transaction?.stripePaymentIntentId}</p>
            <p className="text-zinc-400 text-xs">Amount: ₹{result.transaction?.amount}</p>
          </div>
        )}

        <button
          onClick={handlePay}
          disabled={loading || !receiverId || !amount}
          className="w-full mt-8 bg-emerald-400 hover:bg-emerald-300 text-black font-black text-sm uppercase tracking-widest py-4 transition-colors disabled:opacity-40"
        >
          {loading ? 'Processing...' : 'Send Payment →'}
        </button>
      </div>
    </div>
  )
}