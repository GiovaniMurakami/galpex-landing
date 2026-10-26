import { ArrowRight } from 'lucide-react'
import { XMark } from './Logo'

export function CtaBanner() {
  return (
    <section className="cta">
      <div className="container cta__inner" data-reveal>
        <XMark className="cta__mark" />
        <div className="cta__text">
          <h2>Pronto para conectar sua carga?</h2>
          <p>Conte como é a sua operação e montamos uma proposta sob medida.</p>
        </div>
        <a href="#contato" className="btn btn--white btn--lg">
          Solicitar cotação <ArrowRight size={20} />
        </a>
      </div>
    </section>
  )
}
