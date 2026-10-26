import { ClipboardList, PackageCheck, Repeat2, Route, Truck, Warehouse } from 'lucide-react'

const services = [
  {
    icon: Warehouse,
    title: 'Armazenagem',
    text: 'Galpão estruturado para guardar sua mercadoria com segurança, organização e controle de cada posição.',
  },
  {
    icon: Truck,
    title: 'Transporte',
    text: 'Coleta e entrega rodoviária com rotas planejadas para a carga chegar no prazo combinado.',
  },
  {
    icon: PackageCheck,
    title: 'Expedição',
    text: 'Separação, conferência e embalagem para o pedido sair certo e no horário certo.',
  },
  {
    icon: Repeat2,
    title: 'Cross-docking',
    text: 'Recebemos, consolidamos e despachamos sem que a sua carga fique parada no meio do caminho.',
  },
  {
    icon: ClipboardList,
    title: 'Gestão de estoque',
    text: 'Controle de entradas e saídas com visibilidade do que está armazenado e do que já foi enviado.',
  },
  {
    icon: Route,
    title: 'Distribuição',
    text: 'Abastecimento de clientes e pontos de venda com uma operação pensada para o seu fluxo.',
  },
]

export function Services() {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <header className="section__head" data-reveal>
          <p className="eyebrow">Serviços</p>
          <h2 className="section__title">
            Uma operação completa, <span className="accent">do galpão à entrega.</span>
          </h2>
          <p className="section__lead">
            Você foca no seu negócio. A Galpex cuida de guardar, organizar e levar a sua carga até onde ela
            precisa estar.
          </p>
        </header>

        <div className="services">
          {services.map(({ icon: Icon, title, text }, i) => (
            <article className="service" key={title} data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="service__icon">
                <Icon size={26} strokeWidth={1.75} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
