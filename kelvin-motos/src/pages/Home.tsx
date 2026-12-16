import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { business, services } from '../data/services';

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src="/images/kelvin-garage.png" alt="Ambiente de oficina de motocicletas"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/95 via-black/75 to-black/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
        <div className="mx-auto max-w-[1200px] px-6 py-24 sm:py-32">
          <p className="mb-7 flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-zinc-200"><span className="h-0.5 w-8 bg-[#25afcb]" />OFICINA ESPECIALIZADA EM MOTOS</p>
          <h1 className="max-w-3xl text-5xl font-black uppercase leading-[1.02] tracking-tight sm:text-7xl">Sua moto merece cuidado.<br /><span className="text-[#25afcb]">Você, confiança.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-zinc-200">De manutenção preventiva a diagnóstico eletrônico, CVT e preparação, conheça os serviços da Kelvin Motos em Vargem Grande Paulista.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/servicos" className="inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#25afcb] px-6 font-semibold text-black hover:bg-[#168ca6]">Conheça os serviços <Icon name="arrow" className="h-4 w-4" /></Link>
            <Link to="/localizacao" className="inline-flex min-h-12 items-center gap-3 rounded-sm border border-white/50 px-6 font-semibold hover:bg-white/10"><Icon name="pin" className="h-4 w-4" />Como chegar</Link>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#191919] px-6 py-8">
        <div className="mx-auto grid max-w-[1200px] gap-6 sm:grid-cols-3">
          {[
            ['wrench', 'Serviço bem-feito', 'Atenção em cada detalhe'],
            ['shield', 'Transparência sempre', 'Conversa direta, sem complicação'],
            ['pin', 'Perto de você', 'Na Rodovia Bunjiro Nakao'],
          ].map(([icon, title, text]) => (
            <div key={title} className="flex items-center gap-4">
              <Icon name={icon as 'wrench' | 'shield' | 'pin'} className="h-8 w-8 text-[#25afcb]" />
              <div><h2 className="font-semibold">{title}</h2><p className="mt-1 text-sm text-zinc-400">{text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#151515] px-6 py-10"><div className="mx-auto grid max-w-[1200px] gap-6 sm:grid-cols-3"><div><p className="text-xs font-bold tracking-[0.18em] text-[#25afcb]">AVALIAÇÃO INFORMADA</p><p className="mt-2 text-3xl font-black">{business.rating}</p><p className="text-sm text-zinc-400">{business.reviewCount}</p></div><div><p className="text-xs font-bold tracking-[0.18em] text-[#25afcb]">FALE COM A OFICINA</p><a className="mt-2 block text-xl font-bold hover:text-[#25afcb]" href={business.whatsappLink} target="_blank" rel="noreferrer">{business.whatsapp}</a><p className="text-sm text-zinc-400">WhatsApp</p></div><div><p className="text-xs font-bold tracking-[0.18em] text-[#25afcb]">ENDEREÇO</p><p className="mt-2 text-sm leading-6 text-zinc-200">{business.address}</p></div></div></section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <p className="text-xs font-bold tracking-[0.22em] text-[#25afcb]">CUIDADO PARA SUA MOTO</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
          <h2 className="text-3xl font-bold sm:text-4xl">Conheça nossos serviços.</h2>
          <Link to="/servicos" className="text-sm font-semibold text-[#25afcb] hover:text-white">Ver todos os serviços →</Link>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => <article key={service.title} className="border border-white/10 bg-[#191919] p-6">
            <Icon name={service.icon} className="h-8 w-8 text-[#25afcb]" />
            <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{service.text}</p>
          </article>)}
        </div>
      </section>

      <section className="bg-[#202020] px-6 py-16">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8">
          <div><p className="text-xs font-bold tracking-[0.22em] text-[#25afcb]">ESTAMOS POR PERTO</p><h2 className="mt-3 text-3xl font-bold">Sua próxima visita começa aqui.</h2><p className="mt-3 text-zinc-300">Encontre a Kelvin Motos em Vargem Grande Paulista.</p></div>
          <Link to="/localizacao" className="inline-flex min-h-12 items-center gap-3 bg-[#25afcb] px-6 font-semibold text-black hover:bg-[#168ca6]">Ver localização <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
      </section>
    </>
  );
}
