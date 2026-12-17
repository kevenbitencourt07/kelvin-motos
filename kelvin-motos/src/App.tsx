import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Location from './pages/Location';

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative isolate min-h-screen overflow-x-hidden bg-[#080808] font-sans text-white">
        {/* Fundo compartilhado: imagem inteira + gradient em todas as rotas */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080808]">
          <img
            src="/images/fundo.png"
            alt=""
            className="h-full w-full object-contain object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/80 to-black/90" />
        </div>
        <div className="relative z-10">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicos" element={<Services />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/localizacao" element={<Location />} />
            <Route path="*" element={<div className="mx-auto max-w-[1200px] px-6 py-24"><h1 className="text-4xl font-bold">Página não encontrada</h1><p className="mt-4 text-zinc-400">O endereço acessado não existe.</p></div>} />
          </Routes>
        </main>
        <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}
