import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ClipboardCheck, User, Heart, ArrowRight } from 'lucide-react'

export default function DocStart() {
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [gender, setGender] = useState('')

  // Simple validation to ensure the "Doctor" has data to work with
  const isFormValid = name.trim().length > 1 && gender !== ''

  const handleContinue = () => {
    if (isFormValid) {
      nav('/doc/questions', { state: { name, gender } })
    }
  }

  return (
    <div className='min-h-[80vh] flex items-center justify-center p-6'>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className='max-w-md w-full bg-white rounded-3xl shadow-xl border border-rose-100 overflow-hidden'
      >
        {/* Header Decor */}
        <div className="bg-rose-500 p-6 text-white flex items-center gap-4">
          <div className="bg-white/20 p-3 rounded-xl">
            <ClipboardCheck size={28} />
          </div>
          <div>
            <h2 className='text-2xl font-bold'>Patient Intake</h2>
            <p className="text-rose-100 text-sm">Step 1: Registration</p>
          </div>
        </div>

        <div className="p-8 space-y-6">
          <p className="text-slate-500 text-sm italic">
            "Please provide your details so the Doctor can accurately roast... I mean, diagnose your condition."
          </p>

          {/* Name Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <User size={14} /> Full Name
            </label>
            <input 
              className='w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-rose-400 focus:outline-none transition-all text-slate-700' 
              placeholder='e.g., Hopeless Romantic' 
              value={name}
              onChange={e => setName(e.target.value)} 
            />
          </div>
{/* Gender Selection */}
<div className="space-y-2">
  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
    {/* 2. Updated Icon Component */}
    <Heart size={14} /> Identity
  </label>
  <select 
    className='w-full p-4 rounded-2xl border-2 border-slate-100 focus:border-rose-400 focus:outline-none appearance-none bg-white text-slate-700'
    value={gender}
    onChange={e => setGender(e.target.value)}
  >
    <option value="" disabled>Select how you identify...</option>
    <option value="Male">Male 👨</option>
    <option value="Female">Female 👩</option>
    <option value="Confused">DSD🏳️</option>
    <option value="Spoon">LGBTQ🌈</option>
  </select>
</div>

          {/* Call to Action */}
          <motion.button 
            whileHover={isFormValid ? { scale: 1.02 } : {}}
            whileTap={isFormValid ? { scale: 0.98 } : {}}
            className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
              isFormValid 
                ? 'bg-rose-500 text-white hover:bg-rose-600' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
            onClick={handleContinue}
            disabled={!isFormValid}
          >
            Enter Exam Room <ArrowRight size={20} />
          </motion.button>

          <div className="text-center">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest">
              Confidentiality Guaranteed by Cupid
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}