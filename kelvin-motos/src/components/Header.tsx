import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Brand from './Brand';
import Icon from './Icon';

const links = [
  { to: '/', label: 'Início', end: true },
  { to: '/servicos', label: 'Serviços', end: false },
  { to: '/sobre', label: 'A oficina', end: false },
  { to: '/localizacao', label: 'Localização', end: false },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-11 items-center border-b-2 text-sm transition-colors hover:text-white ${
    isActive ? 'border-[#25afcb] text-white' : 'border-transparent text-zinc-300'
  }`;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="border-b border-white/10 bg-[#191919] px-5">
        <div className="mx-auto flex min-h-9 max-w-[1200px] items-center justify-between gap-4 text-xs text-zinc-300">
          <span className="flex items-center gap-2"><Icon name="pin" className="h-3.5 w-3.5" />Rod. Bunjiro Nakao, 46079 · Vargem Grande Paulista – SP</span>
          <span className="hidden sm:block">Cuidado de verdade para quem vive sobre duas rodas.</span>
        </div>
      </div>
      <header className="relative z-20 border-b border-white/10 bg-[#111111] px-6">
        <div className="mx-auto flex min-h-24 max-w-[1200px] items-center justify-between gap-8">
          <Brand />
          <nav aria-label="Menu principal" className="hidden items-center gap-9 md:flex">
            {links.map((link) => <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>{link.label}</NavLink>)}
          </nav>
          <NavLink to="/localizacao" className="hidden min-h-12 items-center gap-3 rounded-sm bg-[#25afcb] px-6 text-sm font-semibold text-black transition hover:bg-[#168ca6] lg:inline-flex">
            Venha nos visitar <Icon name="arrow" className="h-4 w-4" />
          </NavLink>
          <button aria-label="Abrir menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center md:hidden">
            <Icon name="menu" />
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="Menu móvel" className="flex flex-col border-t border-white/10 pb-4 md:hidden">
            {links.map((link) => <NavLink key={link.to} to={link.to} end={link.end}
              onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center text-sm text-zinc-200">{link.label}</NavLink>)}
          </nav>
        )}
      </header>
    </>
  );
}
