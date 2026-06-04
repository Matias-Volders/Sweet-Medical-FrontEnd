import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from '@/lib/cartContext'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

import HomePage     from '@/pages/HomePage'
import BuscarPage   from '@/pages/BuscarPage'
import CarritoPage  from '@/pages/CarritoPage'
import MedicosPage  from '@/pages/MedicosPage'
import PerfilPage   from '@/pages/PerfilPage'
import TurnosPage   from '@/pages/TurnosPage'
import NotFoundPage from '@/pages/NotFoundPage'

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <a href="#contenido-principal" className="skip-link">
          Ir al contenido principal
        </a>
        <Navbar />
        <main id="contenido-principal">
          <Routes>
            <Route path="/"        element={<HomePage />} />
            <Route path="/buscar"  element={<BuscarPage />} />
            <Route path="/carrito" element={<CarritoPage />} />
            <Route path="/medicos" element={<MedicosPage />} />
            <Route path="/perfil"  element={<PerfilPage />} />
            <Route path="/turnos"  element={<TurnosPage />} />
            <Route path="*"        element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  )
}
