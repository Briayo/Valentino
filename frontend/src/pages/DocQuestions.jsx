import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Activity, AlertCircle } from 'lucide-react'
import api from '../services/api'

const QUESTIONS = [
  { id: 'status', q: "Status Check: So about that relationship status: complicated, taken, or accepting auditions?"},
  { id: 'symptoms', q: "Symptom Check: Reflecting on previous Feb. 14 celebrations, what symptom predominates? Butterflies, Laboured Breathing, Retrosternal chest pain or others(kindly state)?" },
  { id: 'vitamin', q: "Vitamin Choice: Based off your history of, or current entanglements, what would you consider the missing ingredient/piece? (Physical touch, Credit alert, Quality time or others?" },
  { id: 'transplant', q: "Transplant Criteria: When picking a partner, what is the priority: The Exterior (Looks), the System Software (Personality), or the Funding (Money)? and why?" },
  { id: 'history', q: "Endurance Check: What is the longest duration you’ve successfully stayed 'locked in' with a single heartbeat?" },
  { id: 'allergy', q: "Allergy Test: Which red flags or deal-breakers cause an immediate, life-threatening cardiac arrest for you?" },
  { id: 'postop', q: "What’s the most 'unhinged' thing you’ve ever done for love? On a scale of 1–10, how much did it 'shame' you?"},
  { id: 'consultant', q: "Consultant Selection: Which specialist should interpret your heart's lab results?" }
]

export default function DocQuestions() {
  const { state } = useLocation()
  const nav = useNavigate()
  
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState(Array(8).fill('')) 
  const [doctorType, setDoctorType] = useState('normal') 
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Redirect if someone enters questions without filling the landing form (name/gender)
  if (!state?.name) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-rose-50 p-6 text-center">
        <AlertCircle size={48} className="text-red-500 mb-4" />
        <p className="text-slate-600 mb-4">Patient records missing. Please start from the entrance.</p>
        <button onClick={() => nav('/')} className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold">Go Back</button>
      </div>
    )
  }

  const progress = ((currentStep + 1) / QUESTIONS.length) * 100

  const submit = async () => {
    setIsSubmitting(true)
    try {
      const formattedAnswers = answers.map((ans, i) => ({
        question: QUESTIONS[i].q,
        answer: ans
      }))
      
      const res = await api.post('/doc/submit', { 
        ...state, 
        answers: formattedAnswers,
        doctorType
      })
      
      nav('/doc/result', { state: res.data })
    } catch (error) {
      console.error("Diagnosis failed:", error)
      
      // ✅ Handle 429 (Rate Limit) or 500 (API/DB Error) messages
      const errorMsg = error.response?.data?.error || 
                       error.response?.data?.message || 
                       "Network Error: The clinic is under maintenance. Please try again later."
      
      alert(errorMsg) // Simple alert for the 429 "Slow down" message
      setIsSubmitting(false)
    }
  }

  return (
    <div className='min-h-[90vh] flex flex-col items-center justify-center p-6 bg-[#fff1f2]'>
      <div className='max-w-xl w-full space-y-8'>
        
        {/* Simple Progress */}
        <div className="h-1.5 w-full bg-red-100 rounded-full overflow-hidden">
           <motion.div animate={{ width: `${progress}%` }} className="h-full bg-red-600" />
        </div>

        {/* Question Card */}
        <div className="relative bg-white p-10 rounded-2xl shadow-xl border border-red-50 min-h-[350px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-8"
            >
              <h2 className="text-2xl font-serif italic text-slate-800 leading-tight">
                "{QUESTIONS[currentStep].q}"
              </h2>
              
              {currentStep < QUESTIONS.length - 1 ? (
                <textarea
                  className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-all text-lg font-light resize-none"
                  placeholder="Type your answer here..."
                  rows="3"
                  value={answers[currentStep]}
                  onChange={e => {
                    const newAnswers = [...answers]
                    newAnswers[currentStep] = e.target.value
                    setAnswers(newAnswers)
                  }}
                />
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {['Gentle', 'Normal', 'Savage'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setDoctorType(type.toLowerCase())}
                      className={`p-4 rounded-xl border-2 font-bold transition-all ${
                        doctorType === type.toLowerCase() 
                        ? 'border-red-600 bg-red-50 text-red-600' 
                        : 'border-slate-100 text-slate-400 hover:border-red-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex gap-4">
          <button 
            type="button"
            onClick={() => setCurrentStep(prev => prev - 1)}
            disabled={currentStep === 0 || isSubmitting}
            className={`p-4 rounded-xl border border-slate-200 ${currentStep === 0 ? 'invisible' : 'bg-white text-slate-600'}`}
          >
            <ChevronLeft size={24} />
          </button>

          {currentStep === QUESTIONS.length - 1 ? (
            <button 
              type="button"
              onClick={submit}
              disabled={isSubmitting}
              className="flex-1 bg-red-700 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl hover:bg-red-800 disabled:opacity-70 transition-all"
            >
              {isSubmitting ? (
                <> <Activity size={20} className="animate-spin" /> Diagnosing... </>
              ) : (
                "Get Diagnosis"
              )}
            </button>
          ) : (
            <button 
              type="button"
              onClick={() => setCurrentStep(prev => prev + 1)}
              disabled={!answers[currentStep]}
              className="flex-1 bg-slate-900 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-black disabled:opacity-50 transition-all"
            >
              Next <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}