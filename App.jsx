import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Careers from './pages/Careers'
import Tests from './pages/Tests'
import Recommendations from './pages/Recommendations'
import Admin from './pages/Admin'

export default function App(){
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Careers />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </>
  )
}