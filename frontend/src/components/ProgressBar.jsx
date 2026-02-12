import { Activity } from 'lucide-react'


export default function ProgressBar({ count = 0 }) {
const percent = Math.min((count / 500) * 100, 100)


return (
<div className='bg-white p-4 rounded-xl shadow'>
<div className='flex items-center gap-2 mb-2'>
<Activity className='text-primary' />
<span className='text-sm font-medium'>Live Diagnoses</span>
</div>
<div className='w-full bg-pink-100 h-3 rounded-full'>
<div
className='bg-primary h-3 rounded-full transition-all'
style={{ width: `${percent}%` }}
/>
</div>
<p className='text-xs mt-1'>{count} sessions generated</p>
</div>
)
}