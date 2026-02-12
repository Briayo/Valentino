import { motion } from 'framer-motion';
import { HeartPulse, ShieldAlert } from 'lucide-react';

export default function LoveMural({ shouts }) {
  if (!shouts || shouts.length === 0) return null;

  const duplicatedShouts = [...shouts, ...shouts];

  return (
    <div className="bg-[#0f172a] py-12 overflow-hidden relative border-y border-red-900/30 group">
      <motion.div 
        className="flex gap-6 w-max px-6"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ 
          duration: 5, // Faster transition (from 40 to 20)
          ease: "linear", 
          repeat: Infinity 
        }}
        // Slows down on hover for better readability
        whileHover={{ transition: { duration: 60, ease: "linear", repeat: Infinity } }}
      >
        {duplicatedShouts.map((shout, index) => (
          <div
            key={`${shout._id}-${index}`}
            className={`flex-shrink-0 w-[320px] p-6 rounded-sm shadow-2xl relative border-l-8 transition-transform hover:scale-105 z-10 ${
              shout.tier === 'premium' 
              ? 'bg-red-700 border-white text-white' 
              : 'bg-white border-red-600 text-slate-800'
            }`}
          >
            <div className="absolute top-3 right-3 opacity-30">
              {shout.tier === 'premium' ? <ShieldAlert size={24} /> : <HeartPulse size={24} />}
            </div>

            <p className="text-[10px] font-black uppercase tracking-widest mb-4 opacity-60">
              Cardiology Record #{index + 101}
            </p>

            <p className="text-xl font-serif italic mb-6 leading-tight">
              "{shout.message}"
            </p>
            
            <div className="flex justify-between items-end">
                <p className="text-xs font-bold uppercase tracking-tighter opacity-80 border-t pt-2 border-current">
                   Patient: {shout.name}
                </p>
            </div>

            {shout.tier === 'premium' && (
              <div className="absolute bottom-0 left-0 w-full h-1 overflow-hidden opacity-50">
                <motion.div 
                   animate={{ x: [-100, 320] }}
                   transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                   className="w-20 h-full bg-white shadow-[0_0_10px_white]"
                />
              </div>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}