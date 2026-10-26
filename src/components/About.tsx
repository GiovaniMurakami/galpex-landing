import { Truck, Warehouse } from 'lucide-react'
import { ArrowLine } from './ArrowLine'
import { XMark } from './Logo'

export function About() {
  return (
    <section className="section section--gray about" id="galpex">
      <ArrowLine className="about__line" />
      <div className="container about__grid">
        <div className="about__equation" data-reveal aria-label="Galpão mais expedição é igual a Galpex">
          <div className="about__term">
            <span className="about__icon">
              <Warehouse size={34} strokeWidth={1.6} />
            </span>
            <span>Galpão</span>
          </div>
          <span className="about__op">+</span>
          <div className="about__term">
            <span className="about__icon">
              <Truck size={34} strokeWidth={1.6} />
            </span>
            <span>Expedição</span>
          </div>
          <span className="about__op">=</span>
          <div className="about__term about__term--result">
            <span className="about__icon about__icon--mark">
              <XMark />
            </span>
            <span>Galpex</span>
          </div>
        </div>

        <div className="about__content" data-reveal>
          <p className="eyebrow">A Galpex</p>
          <h2 className="section__title">
            Os dois lados da operação <span className="accent">em uma só empresa.</span>
          </h2>
          <p>
            Galpex junta <strong>galpão</strong> e <strong>expedição</strong>. É armazenar bem e despachar
            melhor, sem a sua carga trocar de mãos entre um parceiro e outro.
          </p>
          <p>
            O X da nossa marca são duas setas que se encontram — uma laranja, outra azul, apontando uma para a
            outra. É assim que trabalhamos: conectando a sua carga ao destino dela.
          </p>
        </div>
      </div>
    </section>
  )
}
