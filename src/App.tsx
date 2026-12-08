import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage } from './features/home/HomePage'
import { PlayPage } from './features/play/PlayPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/play" element={<PlayPage />} />
      </Routes>
    </BrowserRouter>
  )
}
