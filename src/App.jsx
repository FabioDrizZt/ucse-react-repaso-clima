import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Clima from './pages/Clima'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clima/:id" element={<Clima />} />
          <Route path="*" element={
            <div className="error-page">
              <h1>404 - Página no encontrada</h1>
              <p>La página que buscas no existe.</p>
            </div>
          } />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
