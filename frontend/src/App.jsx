import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DocStart from './pages/DocStart'
import DocQuestions from './pages/DocQuestions'
import DocResult from './pages/DocResult'
import Shout from './pages/Shout'


export default function App() {
return (
<BrowserRouter>
<Routes>
<Route path='/' element={<Home />} />
<Route path='/doc-start' element={<DocStart />} />
<Route path='/doc/questions' element={<DocQuestions />} />
<Route path='/doc/result' element={<DocResult />} />
<Route path='/shout' element={<Shout />} />
</Routes>
</BrowserRouter>
)
}