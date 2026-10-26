import { Building2, Eye, Handshake, Zap } from 'lucide-react'

const items = [
  {
    icon: Building2,
    title: 'Estrutura própria',
    text: 'Galpão e operação sob a mesma gestão, do recebimento ao despacho.',
  },
  {
    icon: Zap,
    title: 'Agilidade',
    text: 'Processos enxutos para a carga não ficar parada mais do que o necessário.',
  },
  {
    icon: Eye,
    title: 'Visibilidade',
    text: 'Você sabe o que entrou, o que está armazenado e o que já saiu.',
  },
  {
    icon: Handshake,
    title: 'Atendimento próximo',
    text: 'Um time que conhece a sua operação e responde rápido quando você precisa.',
  },
]

export function Differentials() {
  return (
    <section className="section" id="diferenciais">
      <div className="container diff">
        <header className="diff__head" data-reveal>
          <p className="eyebrow">Por que a Galpex</p>
          <h2 className="section__title">
            Estrutura e eficiência <span className="accent">no centro da sua operação.</span>
          </h2>
          <a href="#contato" className="btn btn--navy">
            Fale com a gente
          </a>
        </header>

        <div className="diff__list">
          {items.map(({ icon: Icon, title, text }, i) => (
            <div className="diff__item" key={title} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <Icon size={28} strokeWidth={1.75} />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
