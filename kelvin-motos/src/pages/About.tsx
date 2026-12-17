import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import PageIntro from '../components/PageIntro';

export default function About() {
  return (
    <>
      <PageIntro eyebrow="A OFICINA" title="Quem gosta de moto entende o seu cuidado." text="A Kelvin Motos reúne serviços de manutenção, diagnóstico eletrônico e preparação de motocicletas, com atendimento voltado às necessidades de cada moto e motociclista." />
      <section className="mx-auto grid max-w-[1200px] gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold tracking-[0.22em] text-[#25afcb]">NOSSA ESSÊNCIA</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Muito além da mecânica.</h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-zinc-300">
          <p>Da manutenção preventiva à avaliação de injeção eletrônica, CVT e preparação, cada serviço exige atenção às características da motocicleta.</p>
          <p>A oficina também divulga serviços de remap, acerto de central, preparação de motor e dinamômetro, além de lavagem e venda de peças e acessórios.</p>
          <p>Para confirmar disponibilidade, aplicação e detalhes de cada serviço, entre em contato diretamente com a equipe.</p>
        </div>
      </section>
      <section className="border-y border-white/10 bg-black/55 backdrop-blur-[2px] px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 sm:grid-cols-3">
          {[
            ['shield', 'Compromisso', 'Respeito pela moto e pelo cliente.'],
            ['wrench', 'Atenção', 'Cuidado com cada detalhe do serviço.'],
            ['check', 'Transparência', 'Orientação clara durante o atendimento.'],
          ].map(([icon, title, text]) => <div key={title} className="flex gap-4"><Icon name={icon as 'shield' | 'wrench' | 'check'} className="h-8 w-8 text-[#25afcb]" /><div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-400">{text}</p></div></div>)}
        </div>
      </section>
      <div className="px-6 py-16 text-center"><h2 className="text-3xl font-bold">Venha conhecer a Kelvin Motos.</h2><Link to="/localizacao" className="mt-6 inline-flex min-h-12 items-center gap-3 bg-[#25afcb] px-6 font-semibold text-black hover:bg-[#168ca6]">Como chegar <Icon name="arrow" className="h-4 w-4" /></Link></div>
    </>
  );
}
