import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import SampleLanding from './pages/SampleLanding'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/preview/sample" element={<SampleLanding />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
