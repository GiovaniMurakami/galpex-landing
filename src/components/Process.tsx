const steps = [
  { title: 'Recebimento', text: 'Descarga, conferência e registro da mercadoria na entrada.' },
  { title: 'Armazenagem', text: 'Endereçamento no galpão com organização e segurança.' },
  { title: 'Separação', text: 'Picking e conferência de cada pedido antes de sair.' },
  { title: 'Expedição', text: 'Embalagem, carregamento e documentação prontos.' },
  { title: 'Entrega', text: 'Transporte até o destino, no prazo combinado.' },
]

export function Process() {
  return (
    <section className="section section--navy process" id="operacao">
      <div className="container">
        <header className="section__head section__head--center" data-reveal>
          <p className="eyebrow eyebrow--light">Como funciona</p>
          <h2 className="section__title">
            Sua carga conectada <span className="accent">em cada etapa.</span>
          </h2>
        </header>

        <ol className="steps">
          {steps.map((step, i) => (
            <li className="step" key={step.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
