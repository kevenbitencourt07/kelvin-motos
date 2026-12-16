import { Link } from 'react-router-dom';
import Brand from './Brand';
import { business } from '../data/services';
import Icon from './Icon';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0d0d] px-6 py-8">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6">
        <Brand small />
        <div className="text-xs text-zinc-400"><p>© {new Date().getFullYear()} Kelvin Motos. Paixão por duas rodas.</p><a className="mt-2 inline-block hover:text-[#25afcb]" href={business.whatsappLink} target="_blank" rel="noreferrer">WhatsApp: {business.whatsapp}</a></div>
        <Link to="/" className="inline-flex min-h-11 items-center gap-3 text-sm text-zinc-300 hover:text-white">
          Voltar ao início <span className="-rotate-90"><Icon name="arrow" className="h-4 w-4" /></span>
        </Link>
      </div>
    </footer>
  );
}
