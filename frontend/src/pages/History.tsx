import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function History() {
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const userId = localStorage.getItem('userId')

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/transactions/history/${userId}`)
        setTransactions(res.data.transactions || [])
      } catch (err) {
        console.error(err)
      }
      setLoading(false)
    }
    fetch()
  }, [])

  return (
    <div className="min-h-screen bg-[#060608] text-white" style={{fontFamily: "'DM Mono', monospace"}}>
      <nav className="border-b border-white/5 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 bg-emerald-400 rotate-45" />
          <span className="font-bold tracking-[0.2em] uppercase text-sm">Paygate</span>
        </div>
        <button onClick={() => navigate('/')} className="text-zinc-400 hover:text-white text-xs uppercase tracking-widest transition-colors">← Back</button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 py-16">
        <div className="mb-12">
          <p className="text-zinc-600 text-xs uppercase tracking-widest mb-2">Transactions</p>
          <h1 className="text-4xl font-black tracking-tight">History</h1>
        </div>

        {loading ? (
          <p className="text-zinc-600 text-sm">Loading...</p>
        ) : transactions.length === 0 ? (
          <p className="text-zinc-600 text-sm">No transactions found.</p>
        ) : (
          <div className="space-y-2">
            {/* Header */}
            <div className="grid grid-cols-4 gap-4 px-4 py-2 text-zinc-600 text-xs uppercase tracking-widest border-b border-white/5">
              <span>From</span>
              <span>To</span>
              <span>Amount</span>
              <span>Status</span>
            </div>
            {transactions.map((tx) => (
              <div key={tx._id} className="grid grid-cols-4 gap-4 px-4 py-4 border border-white/5 hover:border-white/10 transition-colors">
                <span className="text-zinc-300 text-xs truncate">{tx.senderId}</span>
                <span className="text-zinc-300 text-xs truncate">{tx.receiverId}</span>
                <span className="text-emerald-400 text-xs font-bold">₹{tx.amount}</span>
                <span className={`text-xs font-bold uppercase ${tx.status === 'success' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {tx.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}