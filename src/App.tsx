import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Quiz from './pages/Quiz'
import Result from './pages/Result'
import TypeDetail from './pages/TypeDetail'
import About from './pages/About'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <>
      <div className="bg-atmosphere" aria-hidden="true" />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result/:code" element={<Result />} />
        <Route path="/result" element={<Result />} />
        {/* 图鉴已合并进主页，旧链接重定向到主页图鉴锚点 */}
        <Route path="/types" element={<Navigate to="/#types" replace />} />
        <Route path="/types/:code" element={<TypeDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </>
  )
}
