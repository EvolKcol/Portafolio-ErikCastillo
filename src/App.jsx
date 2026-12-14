import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import SobreMi from './pages/SobreMi'
import Proyectos from './pages/Proyectos'
import { HashRouter } from 'react-router-dom'
import { GlobalStyles } from '@mui/material'

function App() {
  return (
    
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/sobre-mi" element={<SobreMi />} />
          <Route path="/proyectos" element={<Proyectos />} />
          
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App