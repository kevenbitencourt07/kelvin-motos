export type IconName = 'arrow' | 'pin' | 'wrench' | 'shield' | 'engine' | 'oil' | 'wheel' | 'check' | 'menu' | 'bolt' | 'scan' | 'tune' | 'parts';

export const services: { title: string; text: string; detail: string; tag: string; icon: IconName }[] = [
  { title: 'Manutenção preventiva', text: 'Cuidados periódicos para manter sua motocicleta em boas condições.', detail: 'A manutenção preventiva acompanha o estado dos componentes da motocicleta e ajuda a identificar necessidades de cuidado.', tag: 'PREVENÇÃO', icon: 'wrench' },
  { title: 'Revisão de suspensão', text: 'Avaliação dos componentes da suspensão para estabilidade e conforto.', detail: 'Revisão dos componentes da suspensão, considerando o comportamento da motocicleta e o desgaste identificado.', tag: 'ESTABILIDADE', icon: 'wheel' },
  { title: 'Scanner e injeção eletrônica', text: 'Diagnóstico via scanner e avaliação do sistema de injeção eletrônica.', detail: 'Análise eletrônica para auxiliar na identificação de falhas e no entendimento do funcionamento dos sistemas da motocicleta.', tag: 'DIAGNÓSTICO', icon: 'scan' },
  { title: 'Revisão CVT e preparação de polias', text: 'Serviços voltados ao conjunto de transmissão CVT, especialmente em scooters.', detail: 'Revisão do conjunto CVT e preparação de polias, conforme o modelo e a avaliação técnica.', tag: 'TRANSMISSÃO', icon: 'tune' },
  { title: 'Remap e acerto de central', text: 'Reprogramação de ECU original e acertos de gerenciamento do motor.', detail: 'Serviços de remapeamento e acerto de central eletrônica, incluindo reprogramação de ECU original. A aplicação deve ser avaliada para cada motocicleta.', tag: 'ELETRÔNICA', icon: 'engine' },
  { title: 'Preparação de motor e dinamômetro', text: 'Preparações de motor e serviços de acerto com dinamômetro.', detail: 'Atendimento relacionado à preparação de motores e ao acerto em dinamômetro, conforme o projeto da motocicleta.', tag: 'PERFORMANCE', icon: 'bolt' },
  { title: 'Lavagem, peças e acessórios', text: 'Lavagem e venda de peças e acessórios para motocicletas.', detail: 'Opções de lavagem, peças e acessórios. Consulte a oficina para confirmar disponibilidade e aplicação.', tag: 'CUIDADO E ACESSÓRIOS', icon: 'parts' },
];

export const business = {
  address: 'Rodovia Bunjiro Nakao, 46079 – Jardim Margarida, Vargem Grande Paulista – SP, CEP 06739-012',
  phone: '(11) 4559-2719', phoneLink: 'tel:+551145592719',
  whatsapp: '(11) 98896-6873', whatsappLink: 'https://wa.me/5511988966873',
  rating: '4,6/5', reviewCount: '112 avaliações',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rodovia+Bunjiro+Nakao%2C+46079%2C+Jardim+Margarida%2C+Vargem+Grande+Paulista+-+SP%2C+06739-012',
  hours: [{ days: 'Segunda a quinta', time: '8h às 18h' }, { days: 'Sexta-feira', time: '8h às 17h*' }, { days: 'Sábado e domingo', time: 'Consulte a oficina' }],
  paymentMethods: ['Crédito', 'Débito', 'Aproximação (NFC)'],
};
