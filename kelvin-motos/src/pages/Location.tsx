import { useState } from 'react';
import Icon from '../components/Icon';
import PageIntro from '../components/PageIntro';
import { business, services } from '../data/services';

export default function Location() {
  const [selected, setSelected] = useState('Manutenção preventiva');
  const [copied, setCopied] = useState(false);
  async function copyMessage() {
    try { await navigator.clipboard.writeText(`Olá, Kelvin Motos! Gostaria de saber mais sobre ${selected.toLowerCase()} para minha moto.`); setCopied(true); }
    catch { setCopied(false); }
  }
  return <>
    <PageIntro eyebrow="ONDE ESTAMOS" title="Passe na Kelvin Motos." text="Estamos no Jardim Margarida, em Vargem Grande Paulista. Confira o endereço, os horários e fale diretamente com a oficina." />
    <section className="mx-auto grid max-w-[1200px] gap-12 px-6 py-16 md:grid-cols-2">
      <div>
        <p className="text-xs font-bold tracking-[0.22em] text-[#25afcb]">NOSSA LOCALIZAÇÃO</p><h2 className="mt-3 text-3xl font-bold">Estamos esperando sua visita.</h2>
        <p className="mt-5 leading-7 text-zinc-300">{business.address}</p>
        <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-3 border border-[#25afcb] px-6 font-semibold text-[#25afcb] hover:bg-[#25afcb] hover:text-black">Abrir no Google Maps <Icon name="arrow" className="h-4 w-4" /></a>
        <div className="mt-10 border border-white/10 bg-black/55 backdrop-blur-[2px] p-6"><h3 className="text-xl font-bold">Horário de atendimento</h3><div className="mt-5 space-y-4">{business.hours.map(x=><div key={x.days} className="flex justify-between gap-4 border-b border-white/10 pb-3 text-sm"><span className="text-zinc-300">{x.days}</span><strong>{x.time}</strong></div>)}</div><p className="mt-4 text-xs leading-5 text-zinc-500">* Há diretórios que indicam fechamento às 18h na sexta-feira. Confirme pelo WhatsApp antes de ir.</p></div>
      </div>
      <div className="space-y-5">
        <div className="border border-white/10 bg-black/55 backdrop-blur-[2px] p-7"><h3 className="text-xl font-bold">Avaliação dos clientes</h3><p className="mt-2 text-3xl font-black text-[#25afcb]">{business.rating}</p><p className="text-sm text-zinc-400">{business.reviewCount}, conforme informações fornecidas.</p></div>
        <div className="border border-white/10 bg-black/55 backdrop-blur-[2px] p-7"><h3 className="text-xl font-bold">Formas de pagamento informadas</h3><div className="mt-4 flex flex-wrap gap-2">{business.paymentMethods.map(x=><span key={x} className="border border-white/15 px-3 py-2 text-sm text-zinc-300">{x}</span>)}</div></div>
        <div className="border border-white/10 bg-black/55 backdrop-blur-[2px] p-7"><h2 className="text-2xl font-bold">Fale com a Kelvin Motos.</h2><p className="mt-3 text-zinc-300">WhatsApp: {business.whatsapp}</p><a href={business.whatsappLink} target="_blank" rel="noreferrer" className="mt-5 flex min-h-12 items-center justify-center gap-3 bg-[#25afcb] px-6 font-semibold text-black hover:bg-[#168ca6]">Conversar pelo WhatsApp <Icon name="arrow" className="h-4 w-4" /></a><a href={business.phoneLink} className="mt-3 flex min-h-12 items-center justify-center border border-white/20 px-6 font-semibold hover:bg-white/5">Ligar: {business.phone}</a></div>
        <div className="border border-white/10 bg-black/55 backdrop-blur-[2px] p-7"><h3 className="text-xl font-bold">Prepare sua mensagem</h3><label htmlFor="service" className="mb-2 mt-5 block text-sm font-semibold">Qual serviço você procura?</label><select id="service" value={selected} onChange={e=>{setSelected(e.target.value);setCopied(false);}} className="min-h-12 w-full border border-zinc-600 bg-[#111111] px-3 text-white">{[...services.map(x=>x.title),'Outro serviço'].map(x=><option key={x}>{x}</option>)}</select><button onClick={copyMessage} className="mt-4 flex min-h-12 w-full items-center justify-center gap-3 border border-[#25afcb] px-6 font-semibold text-[#25afcb] hover:bg-[#25afcb] hover:text-black">{copied?'Mensagem copiada':'Copiar mensagem'} <Icon name={copied?'check':'arrow'} className="h-4 w-4" /></button><p aria-live="polite" className="mt-3 text-xs text-zinc-400">{copied?'Mensagem copiada. Cole-a na conversa para enviar.':'A mensagem será apenas copiada; você decide se deseja enviá-la.'}</p></div>
      </div>
    </section>
  </>;
}
