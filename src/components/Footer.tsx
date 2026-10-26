import { Logo } from './Logo'
import { contact, nav } from '../config'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo variant="dark" className="footer__logo" />
        <nav className="footer__nav" aria-label="Rodapé">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="footer__contact">
          <a href={`tel:+55${contact.phone.replace(/\D/g, '')}`}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {year} Galpex. Todos os direitos reservados.</span>
        <span>Armazenagem e transporte</span>
      </div>
    </footer>
  )
}
