import { useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Share2, MessageCircle, Home, AlertCircle, Quote } from 'lucide-react'

export default function DocResult() {
  const { state } = useLocation()
  
  if (!state) return (
    <div className="h-screen flex flex-col items-center justify-center space-y-4 bg-rose-50">
      <AlertCircle size={48} className="text-red-400" />
      <p className="text-slate-600 font-serif italic">No record found.</p>
      <Link to="/" className="text-red-600 font-bold underline">Return Home</Link>
    </div>
  )

  const appLink = window.location.origin

  // 🔥 Gender-aware language tweak
  const genderLabel =
    state.gender?.toLowerCase() === "male"
      ? "Male Patient"
      : state.gender?.toLowerCase() === "female"
      ? "Female Patient"
      : "Romantic Subject"

  const pronoun =
    state.gender?.toLowerCase() === "male"
      ? "He"
      : state.gender?.toLowerCase() === "female"
      ? "She"
      : "They"

  const shareText = `💘 OFFICIAL LOVE DIAGNOSIS 💘
Patient: ${state.name}
Diagnosis: ${state.diagnosis}

"${state.roast.substring(0, 120)}..."

Get yours: ${appLink}`

  const encodedText = encodeURIComponent(shareText)

  return (
    <div className='min-h-screen bg-[#fff1f2] py-12 px-6 flex flex-col items-center'>
      
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className='max-w-2xl w-full bg-white shadow-xl rounded-sm p-10 md:p-16 relative overflow-hidden border-t-8 border-red-700'
      >
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#cc0000_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Header */}
        <div className="text-center mb-10 relative z-10">
          <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-3">
            Official Diagnosis Record
          </p>

          <h1 className="text-4xl md:text-5xl font-serif font-black text-red-700 leading-tight italic">
            "{state.diagnosis}"
          </h1>
        </div>

        {/* Patient Strip */}
        <div className="mb-10 border-y border-slate-100 py-6 flex justify-between text-sm font-semibold text-slate-600 tracking-wide uppercase relative z-10">
          <span>Patient: {state.name}</span>
          <span>{genderLabel}</span>
        </div>

        {/* Roast Body */}
        <div className="relative z-10 mb-12">
          <Quote size={40} className="text-red-100 absolute -top-6 -left-4 -z-10" />
          <p className="text-lg md:text-xl text-slate-800 leading-relaxed font-serif text-justify opacity-90">
            {state.roast}
          </p>
        </div>

        {/* Clinical Footer */}
        <div className="border-t border-slate-100 pt-8 flex flex-col items-end relative z-10">
          <p className="text-xs text-slate-400 italic mb-3">
            This evaluation reflects observed behavioural patterns and emotional response markers
            as presented by {state.name}. Further exposure to emotionally available humans is advised.
          </p>

          <div className="font-dancing text-3xl text-slate-900 -rotate-3 mb-2">
            Dr. Cupid A.B.
          </div>

          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Chief of Cardiology, Lagos
          </p>
        </div>
      </motion.div>

      {/* Share Buttons */}
      <div className='max-w-2xl w-full mt-8 flex gap-4'>
        <a 
          href={`https://wa.me/?text=${encodedText}`} 
          className='flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white p-4 rounded-xl font-bold shadow-lg hover:brightness-105 transition-all'
        >
          <MessageCircle size={20} /> WhatsApp
        </a>

        <a 
          href={`https://twitter.com/intent/tweet?text=${encodedText}`} 
          className='flex-1 flex items-center justify-center gap-2 bg-black text-white p-4 rounded-xl font-bold shadow-lg hover:bg-slate-800 transition-all'
        >
          <Share2 size={20} /> Share
        </a>
      </div>

      <Link 
        to="/" 
        className="mt-8 flex items-center gap-2 text-slate-400 font-bold hover:text-red-600 transition-colors uppercase text-xs tracking-widest"
      >
        <Home size={16} /> Discharge Patient
      </Link>
    </div>
  )
}
