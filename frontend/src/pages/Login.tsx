import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function Login() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register'
      const res = await api.post(endpoint, { email, password })
      if (isLogin) {
        localStorage.setItem('token', res.data.token)
        localStorage.setItem('userId', email)
        navigate('/')
      } else {
        setIsLogin(true)
        setError('Account created. Login now.')
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Something went wrong')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#060608] text-white flex overflow-hidden" style={{fontFamily: "'DM Mono', monospace"}}>
      
      {/* Left Panel */}
      <div className="hidden lg:flex w-1/2 flex-col justify-between p-16 border-r border-white/5 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.08),transparent_60%)]" />
        
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-emerald-400 rotate-45" />
            <span className="text-xl font-bold tracking-[0.2em] uppercase">Paygate</span>
          </div>
        </div>

        <div className="relative">
          <div className="text-[80px] font-black leading-none tracking-tighter text-white/5 select-none mb-8">
            MOVE<br/>MONEY<br/>FAST
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
            Microservices payment infrastructure. Fraud detection. Real-time notifications. Built for scale.
          </p>
          <div className="mt-12 flex gap-8">
            <div>
              <div className="text-2xl font-black text-emerald-400">99.9%</div>
              <div className="text-zinc-600 text-xs uppercase tracking-widest mt-1">Uptime</div>
            </div>
            <div>
              <div className="text-2xl font-black text-emerald-400">&lt;50ms</div>
              <div className="text-zinc-600 text-xs uppercase tracking-widest mt-1">Latency</div>
            </div>
            <div>
              <div className="text-2xl font-black text-emerald-400">256bit</div>
              <div className="text-zinc-600 text-xs uppercase tracking-widest mt-1">Encrypted</div>
            </div>
          </div>
        </div>

        <div className="relative text-zinc-700 text-xs">
          © 2026 Paygate Infrastructure
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/3 rounded-full blur-3xl" />
        
        <div className="w-full max-w-sm relative">
          
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-6 lg:hidden">
              <div className="w-5 h-5 bg-emerald-400 rotate-45" />
              <span className="text-lg font-bold tracking-[0.2em] uppercase">Paygate</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight">
              {isLogin ? 'Welcome back.' : 'Get started.'}
            </h1>
            <p className="text-zinc-500 text-sm mt-2">
              {isLogin ? 'Enter your credentials to continue.' : 'Create your account below.'}
            </p>
          </div>

          {/* Toggle */}
          <div className="flex gap-4 mb-8 border-b border-white/5 pb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`text-sm font-bold uppercase tracking-widest transition-all pb-1 ${isLogin ? 'text-emerald-400 border-b-2 border-emerald-400' : 'text-zinc-600 hover:text-zinc-400'}`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`text-sm font-bold uppercase tracking-widest transition-all pb-1 ${!isLogin ? 'text-emerald-400 border-b-2 border-emerald-400' : 'text-zinc-600 hover:text-zinc-400'}`}
            >
              Register
            </button>
          </div>

          {/* Fields */}
          <div className="space-y-5">
            <div>
              <label className="text-zinc-500 text-xs uppercase tracking-widest mb-2 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent border border-white/10 hover:border-white/20 focus:border-emerald-400/60 rounded-none px-4 py-3 text-white placeholder-zinc-700 focus:outline-none transition-colors text-sm"
              />
            </div>
            <div>
              <label className="text-zinc-500 text-xs uppercase tracking-widest mb-2 block">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent border border-white/10 hover:border-white/20 focus:border-emerald-400/60 rounded-none px-4 py-3 text-white placeholder-zinc-700 focus:outline-none transition-colors text-sm"
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
            </div>
          </div>

          {error && (
            <p className={`mt-4 text-xs font-mono ${error.includes('created') ? 'text-emerald-400' : 'text-red-400'}`}>
              ⚠ {error}
            </p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full mt-8 bg-emerald-400 hover:bg-emerald-300 text-black font-black text-sm uppercase tracking-widest py-4 transition-colors disabled:opacity-40 rounded-none"
          >
            {loading ? 'Processing...' : isLogin ? 'Login →' : 'Create Account →'}
          </button>

          <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-zinc-600 text-xs">All systems operational</span>
          </div>
        </div>
      </div>
    </div>
  )
}