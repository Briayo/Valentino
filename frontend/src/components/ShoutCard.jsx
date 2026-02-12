import { Heart } from 'lucide-react'


export default function ShoutCard({ name, message, tier }) {
return (
<div className='min-w-[220px] bg-white p-4 rounded-xl shadow'>
<div className='flex items-center gap-1 text-primary mb-1'>
<Heart size={16} />
<span className='font-semibold'>{name}</span>
</div>
<p className='text-sm'>{message}</p>
<span className='text-xs opacity-70'>
{tier === 'premium' ? '💎 Premium' : '🆓 Free'}
</span>
</div>
)
}