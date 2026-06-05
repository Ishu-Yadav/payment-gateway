import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()
  const userId = localStorage.getItem('userId')

  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[#060608] text-white" style={{fontFamily: "'DM Mono', monospace"}}>
      {/* Navbar */}
      <nav className="border-b border-white/5 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 bg-emerald-400 rotate-45" />
          <span className="font-bold tracking-[0.2em] uppercase text-sm">Paygate</span>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => navigate('/pay')} className="text-zinc-400 hover:text-white text-xs uppercase tracking-widest transition-colors">Send</button>
          <button onClick={() => navigate('/history')} className="text-zinc-400 hover:text-white text-xs uppercase tracking-widest transition-colors">History</button>
          <button onClick={logout} className="text-red-400 hover:text-red-300 text-xs uppercase tracking-widest transition-colors">Logout</button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-8 py-16">
        {/* Welcome */}
        <div className="mb-16">
          <p className="text-zinc-600 text-xs uppercase tracking-widest mb-2">Logged in as</p>
          <h1 className="text-4xl font-black tracking-tight">{userId}</h1>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="border border-white/10 p-6">
            <p className="text-zinc-600 text-xs uppercase tracking-widest mb-3">Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-emerald-400 font-bold text-sm">Active</span>
            </div>
          </div>
          <div className="border border-white/10 p-6">
            <p className="text-zinc-600 text-xs uppercase tracking-widest mb-3">Network</p>
            <span className="text-white font-bold text-sm">Stripe + RabbitMQ</span>
          </div>
          <div className="border border-white/10 p-6">
            <p className="text-zinc-600 text-xs uppercase tracking-widest mb-3">Fraud Shield</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              <span className="text-emerald-400 font-bold text-sm">Online</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/pay')}
            className="border border-emerald-400/30 hover:border-emerald-400 hover:bg-emerald-400/5 p-8 text-left transition-all group"
          >
            <div className="text-2xl font-black mb-2 group-hover:text-emerald-400 transition-colors">Send Money →</div>
            <p className="text-zinc-600 text-xs">Instant transfer with fraud detection</p>
          </button>
          <button
            onClick={() => navigate('/history')}
            className="border border-white/10 hover:border-white/20 p-8 text-left transition-all group"
          >
            <div className="text-2xl font-black mb-2 group-hover:text-white transition-colors">View History →</div>
            <p className="text-zinc-600 text-xs">All your transactions in one place</p>
          </button>
        </div>
      </div>
    </div>
  )
}