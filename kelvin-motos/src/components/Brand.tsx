import { Link } from 'react-router-dom';

export default function Brand({ small = false }: { small?: boolean }) {
  return (
    <Link to="/" aria-label="Kelvin Motos — início" className="inline-flex items-center gap-3">
      <span className="flex flex-col gap-[7px]" aria-hidden="true">
        <span className="h-[7px] w-14 bg-[#25afcb]" />
        <span className="h-[7px] w-10 bg-[#25afcb]" />
        <span className="h-[7px] w-7 bg-[#25afcb]" />
      </span>
      <span className={`${small ? 'text-lg' : 'text-2xl'} font-bold uppercase leading-tight tracking-wide text-white`}
        style={{ fontFamily: "'Roboto Slab', serif" }}>
        KELVIN<br />MOTOS
      </span>
    </Link>
  );
}
