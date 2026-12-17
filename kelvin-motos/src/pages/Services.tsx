import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import PageIntro from '../components/PageIntro';
import { services } from '../data/services';

export default function Services() {
  return (
    <>
      <PageIntro eyebrow="O QUE FAZEMOS" title="Cuidado em cada detalhe da sua moto." text="Conheça as áreas de atendimento da Kelvin Motos. Cada motocicleta tem suas necessidades, por isso o primeiro passo é entender o que ela precisa." />
      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.title} className="border border-white/10 bg-black/55 backdrop-blur-[2px] p-7 sm:p-9">
              <div className="flex items-center justify-between"><Icon name={service.icon} className="h-10 w-10 text-[#25afcb]" /><span className="text-sm text-zinc-500">0{index + 1}</span></div>
              <p className="mt-7 text-xs font-bold tracking-[0.18em] text-[#25afcb]">{service.tag}</p>
              <h2 className="mt-2 text-2xl font-bold">{service.title}</h2>
              <p className="mt-4 leading-7 text-zinc-300">{service.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-black/60 backdrop-blur-[2px] px-6 py-16">
        <div className="mx-auto max-w-[1200px] text-center">
          <h2 className="text-3xl font-bold">Não sabe qual serviço sua moto precisa?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-zinc-300">Conte o que está acontecendo ou venha conversar com a oficina. A equipe poderá entender sua necessidade e orientar o atendimento adequado.</p>
          <Link to="/localizacao" className="mt-7 inline-flex min-h-12 items-center gap-3 bg-[#25afcb] px-6 font-semibold text-black hover:bg-[#168ca6]">Encontre a oficina <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
      </section>
    </>
  );
}
