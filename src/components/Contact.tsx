import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { contact } from '../config'

const serviceOptions = ['Armazenagem', 'Transporte', 'Expedição', 'Cross-docking', 'Gestão de estoque', 'Outro']

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '').trim()

    const body = [
      `Nome: ${field('nome')}`,
      `Empresa: ${field('empresa')}`,
      `Telefone: ${field('telefone')}`,
      `E-mail: ${field('email')}`,
      `Serviço: ${field('servico')}`,
      '',
      field('mensagem'),
    ].join('\n')

    const url = contact.whatsapp
      ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Olá, Galpex! Quero uma cotação.\n\n${body}`)}`
      : `mailto:${contact.email}?subject=${encodeURIComponent(`Cotação — ${field('empresa') || field('nome')}`)}&body=${encodeURIComponent(body)}`

    window.open(url, contact.whatsapp ? '_blank' : '_self')
    setSent(true)
  }

  return (
    <section className="section section--gray" id="contato">
      <div className="container contact">
        <div className="contact__info" data-reveal>
          <p className="eyebrow">Contato</p>
          <h2 className="section__title">
            Vamos conversar sobre <span className="accent">a sua carga.</span>
          </h2>
          <p className="section__lead">
            Preencha o formulário com os dados da sua operação e a nossa equipe comercial retorna com uma
            proposta.
          </p>

          <ul className="contact__list">
            <li>
              <Phone size={20} />
              <a href={`tel:+55${contact.phone.replace(/\D/g, '')}`}>{contact.phone}</a>
            </li>
            <li>
              <Mail size={20} />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            {contact.address && (
              <li>
                <MapPin size={20} />
                <span>{contact.address}</span>
              </li>
            )}
          </ul>
        </div>

        <form className="form" onSubmit={handleSubmit} data-reveal>
          <div className="form__row">
            <label>
              Nome*
              <input name="nome" required autoComplete="name" />
            </label>
            <label>
              Empresa
              <input name="empresa" autoComplete="organization" />
            </label>
          </div>
          <div className="form__row">
            <label>
              Telefone / WhatsApp*
              <input name="telefone" type="tel" required autoComplete="tel" />
            </label>
            <label>
              E-mail
              <input name="email" type="email" autoComplete="email" />
            </label>
          </div>
          <label>
            Serviço de interesse
            <select name="servico" defaultValue="Armazenagem">
              {serviceOptions.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </label>
          <label>
            Conte sobre a sua operação
            <textarea name="mensagem" rows={4} placeholder="Tipo de carga, volume, origem e destino..." />
          </label>
          <button type="submit" className="btn btn--primary btn--lg form__submit">
            Enviar pedido de cotação <Send size={18} />
          </button>
          {sent && (
            <p className="form__note" role="status">
              Obrigado! Finalize o envio na janela que abriu e retornaremos em breve.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
