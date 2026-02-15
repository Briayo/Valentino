import { useEffect, useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { motion } from "framer-motion";
import { Stethoscope, Activity, HeartPulse, Megaphone, Sparkles } from 'lucide-react'
import api from '../services/api'
import LoveMural from '../components/LoveMural'
import ClinicClosedOverlay from '../components/ClinicClosedOverlay'

export default function Home() {
  const [count, setCount] = useState(0)
  const [shouts, setShouts] = useState([])
  const location = useLocation()
  const navigate = useNavigate()

  // 🔒 Toggle this manually if needed
  const isClosed = true

  // 🔒 OR automatically close after Feb 14
  /*
  const today = new Date()
  const isClosed =
    today.getMonth() > 1 ||
    (today.getMonth() === 1 && today.getDate() > 14)
  */

  useEffect(() => {
    fetchAll()
    const i = setInterval(fetchAll, 10000)
    return () => clearInterval(i)
  }, [])

  const fetchAll = async () => {
    try {
      const stats = await api.get('/doc/stats')
      const mural = await api.get('/shout')
      setCount(stats.data.count)
      setShouts(mural.data)
    } catch (err) {
      console.error("Clinic offline")
    }
  }

  return (
    <>
      {/* 🔥 Overlay (Sits on top of everything) */}
      {isClosed && <ClinicClosedOverlay />}

      {/* ORIGINAL HOMEPAGE (Hidden underneath) */}
      <div className='min-h-screen bg-rose-50/50 pb-20 relative overflow-x-hidden'>
        
        {/* HERO SECTION */}
        <header className='max-w-4xl mx-auto p-6 text-center pt-20 space-y-6'>
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            className="inline-flex items-center gap-3 p-4 bg-white rounded-full shadow-xl shadow-rose-100 mb-4"
          >
              <HeartPulse className="text-rose-500 animate-pulse" size={32} />
              <div className="h-8 w-[1px] bg-rose-200" />
              <span className="text-xl font-black text-slate-800 tracking-tighter uppercase">
                Cupid MD
              </span>
          </motion.div>
          
          <h1 className='text-5xl md:text-6xl font-serif italic text-slate-900 leading-tight'>
            The <span className="text-rose-600 not-italic font-bold">Cardiology</span> Visit. 💘
          </h1>
          <p className='text-slate-500 text-lg max-w-md mx-auto font-light'>
            A deep-searching heart scan for the romantically impaired.
            Diagnose your arrhythmia or file a public heart report.
          </p>
        </header>

        <main className='max-w-5xl mx-auto p-6 space-y-16'>
          
          {/* MAIN NAVIGATION */}
          <div className='grid md:grid-cols-2 gap-8'>
            
            <Link to="/doc-start" className="group">
              <div className="h-full bg-white p-10 rounded-[2.5rem] shadow-xl shadow-rose-100 hover:shadow-2xl transition-all border-2 border-transparent hover:border-rose-400 relative overflow-hidden">
                <div className="bg-rose-500 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:rotate-6 transition-transform shadow-lg shadow-rose-200">
                  <Stethoscope size={28} />
                </div>
                <h2 className="text-3xl font-serif italic text-slate-900 mb-2">
                  See a Specialist
                </h2>
                <p className="text-slate-500 mb-8 font-light leading-relaxed">
                  Submit to a 7-step cardiovascular audit.
                  Find out if it's true love or just high blood pressure.
                </p>
                <div className="text-rose-600 font-black text-xs uppercase tracking-widest flex items-center gap-2">
                  Start Examination <Activity size={16} className="animate-pulse" />
                </div>
              </div>
            </Link>

            <Link to="/shout" className="group">
              <div className="h-full bg-rose-600 p-10 rounded-[2.5rem] shadow-xl hover:shadow-rose-300 transition-all relative overflow-hidden text-white group-hover:-translate-y-1">
                <div className="bg-white/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-white/30 group-hover:scale-110 transition-transform">
                  <Megaphone size={28} />
                </div>
                <h2 className="text-3xl font-serif italic mb-2">
                  File a Heart Report
                </h2>
                <p className="text-rose-100 mb-8 font-light leading-relaxed">
                  Leave a permanent note on the Cardiology Wall.
                  Broadcast your shoutout for all patients to see.
                </p>
                <div className="text-white font-black text-xs uppercase tracking-widest flex items-center gap-2">
                  Document Record <Sparkles size={16} />
                </div>
              </div>
            </Link>
          </div>

          {/* CLINIC ACTIVITY STATS */}
          <section className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl border border-rose-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-rose-100 p-3 rounded-full text-rose-600">
                <Activity size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-rose-400 tracking-widest">
                  Live Clinic Activity
                </p>
                <p className="text-xl font-serif italic text-slate-800">
                  Cardiology Ward is currently active
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-rose-600">{count}</p>
              <p className="text-[10px] font-black uppercase text-slate-400">
                Cases Filed
              </p>
            </div>
          </section>

          {/* THE MURAL */}
          <section className="space-y-6">
            <div className="flex items-end justify-between px-2">
              <div>
                <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-[0.3em]">
                  The Registry
                </h3>
                <h2 className="text-4xl font-serif italic text-slate-900">
                  The Cardiology Wall
                </h2>
              </div>
              <Link
                to="/shout"
                className="text-xs font-bold text-rose-500 hover:underline tracking-tighter"
              >
                View Full Archive →
              </Link>
            </div>

            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              <LoveMural shouts={shouts} />
            </div>
          </section>
        </main>

        <p className="text-center text-slate-400 text-[10px] font-bold uppercase tracking-widest pb-10">
          &copy; 2026 ABIADE BRIGHT AYOMIDE — All Hearts Reserved.
        </p>
      </div>
    </>
  )
}
