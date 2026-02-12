import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Megaphone, Heart, Lock, Send, Info, Clock, Star } from 'lucide-react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Shout() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [tier, setTier] = useState('free')
  const [code, setCode] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const nav = useNavigate()

  const submit = async () => {
    if (!name || !message) return alert("Please fill in the blanks, Cupid!")
    
    setIsSubmitting(true)
    try {
      await api.post('/shout', { name, message, tier, code })
      // Custom success state instead of a generic alert
      nav('/', { state: { messageSent: true } })
    } catch (err) {
      alert(err.response?.data?.message || 'Unauthorized: That code is incorrect!')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center p-6'>
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className='max-w-md w-full bg-white/10 backdrop-blur-xl rounded-[2rem] border border-white/20 p-8 shadow-2xl text-white'
      >
        {/* Header */}
        <div className="text-center mb-8 space-y-2">
          <div className="inline-block p-4 bg-white/20 rounded-2xl mb-2">
            <Megaphone size={32} className="text-white animate-bounce" />
          </div>
          <h2 className='text-3xl font-black'>Tell The World</h2>
          <p className="text-rose-100 text-sm">Broadcast your love on the global mural.</p>
        </div>

        <div className='space-y-5'>
          {/* Inputs */}
          <div className="relative">
            <input 
              className='w-full p-4 bg-white/10 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/50 placeholder:text-rose-100 text-white' 
              placeholder='Your Name (or Anonymous)' 
              onChange={e => setName(e.target.value)} 
            />
          </div>

          <div className="relative">
            <textarea 
              maxLength={100}
              className='w-full p-4 bg-white/10 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/50 placeholder:text-rose-100 text-white h-32 resize-none' 
              placeholder='Your shout-out...' 
              onChange={e => setMessage(e.target.value)} 
            />
            <span className="absolute bottom-3 right-4 text-[10px] text-rose-200 font-mono">
              {message.length}/100
            </span>
          </div>

          {/* Tier Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div 
              onClick={() => setTier('free')}
              className={`cursor-pointer p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                tier === 'free' ? 'bg-white text-rose-600 border-white' : 'border-white/20 text-white hover:bg-white/5'
              }`}
            >
              <Clock size={20} />
              <span className="text-xs font-bold uppercase">Free (30m)</span>
            </div>
            
            <div 
              onClick={() => setTier('premium')}
              className={`cursor-pointer p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                tier === 'premium' ? 'bg-yellow-400 text-slate-900 border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.4)]' : 'border-white/20 text-white hover:bg-white/5'
              }`}
            >
              <Star size={20} fill={tier === 'premium' ? "currentColor" : "none"} />
              <span className="text-xs font-bold uppercase">Premium (24h)</span>
            </div>
          </div>

          {/* Premium Code Field */}
          <AnimatePresence>
            {tier === 'premium' && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="relative mt-2">
                  <Lock className="absolute left-4 top-4 text-white/50" size={18} />
                  <input 
                    type="password"
                    className='w-full p-4 pl-12 bg-black/20 border border-white/10 rounded-2xl focus:outline-none placeholder:text-white/30 text-white' 
                    placeholder='Enter Developer Code' 
                    onChange={e => setCode(e.target.value)} 
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Button */}
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-xl transition-all ${
              tier === 'premium' ? 'bg-yellow-400 text-slate-900' : 'bg-white text-rose-600'
            }`}
            onClick={submit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Broadcasting..." : <><Send size={20}/> Send Shout-out</>}
          </motion.button>

          <p className="flex items-center justify-center gap-1 text-[10px] text-rose-100 uppercase tracking-widest opacity-70">
            <Info size={10} /> Free shouts disappear after 30 minutes
          </p>
        </div>
      </motion.div>
    </div>
  )
}