import { ArrowRight, Boxes, ShieldCheck, Truck } from 'lucide-react'
import { ArrowLine } from './ArrowLine'
import { XMark } from './Logo'

const highlights = [
  { icon: Boxes, label: 'Armazenagem estruturada' },
  { icon: Truck, label: 'Transporte e expedição' },
  { icon: ShieldCheck, label: 'Carga sob controle' },
]

export function Hero() {
  return (
    <section className="hero" id="topo">
      <ArrowLine className="hero__line hero__line--top" />
      <ArrowLine className="hero__line hero__line--side" />

      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow eyebrow--light">Armazenagem e transporte</p>
          <h1 className="hero__title">
            Movimentamos o que <strong>move seu negócio.</strong>
          </h1>
          <p className="hero__lead">
            Nasce a Galpex. Estrutura e eficiência no centro da sua operação — do galpão à expedição,
            cuidamos da sua carga em cada etapa.
          </p>
          <div className="hero__actions">
            <a href="#contato" className="btn btn--primary btn--lg">
              Solicitar cotação <ArrowRight size={20} />
            </a>
            <a href="#servicos" className="btn btn--ghost btn--lg">
              Conheça os serviços
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__ring" />
          <XMark className="hero__mark" />
        </div>
      </div>

      <div className="container">
        <ul className="hero__highlights">
          {highlights.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon size={22} strokeWidth={1.75} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
