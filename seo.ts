import type { Plugin } from 'vite'
import { contact } from './src/config.ts'

const services = [
  { name: 'Armazenagem', description: 'Armazenagem de mercadorias em galpão estruturado, com organização e controle.' },
  { name: 'Transporte de cargas', description: 'Coleta e entrega rodoviária com rotas planejadas.' },
  { name: 'Expedição', description: 'Separação, conferência, embalagem e carregamento de pedidos.' },
  { name: 'Cross-docking', description: 'Recebimento, consolidação e despacho sem armazenagem prolongada.' },
  { name: 'Gestão de estoque', description: 'Controle de entradas e saídas com visibilidade do estoque.' },
  { name: 'Distribuição', description: 'Abastecimento de clientes e pontos de venda.' },
]

function structuredData(url: string) {
  const phone = contact.phone.replace(/\D/g, '')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${url}/#organization`,
        name: 'Galpex',
        slogan: 'Conectando sua carga',
        description:
          'Empresa de armazenagem e transporte: galpão, expedição, cross-docking, gestão de estoque e distribuição em uma só operação logística.',
        url: `${url}/`,
        logo: `${url}/icon-512.png`,
        image: `${url}/og-image.jpg`,
        email: contact.email,
        telephone: `+55${phone}`,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: `+55${phone}`,
          email: contact.email,
          availableLanguage: 'Portuguese',
        },
        knowsAbout: ['Armazenagem', 'Logística', 'Transporte de cargas', 'Expedição', 'Cross-docking'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Serviços de logística',
          itemListElement: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.name, description: s.description },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${url}/#website`,
        url: `${url}/`,
        name: 'Galpex',
        inLanguage: 'pt-BR',
        publisher: { '@id': `${url}/#organization` },
      },
    ],
  }
}

/** Injeta o JSON-LD e gera robots.txt e sitemap.xml a partir de VITE_SITE_URL. */
export function seo(siteUrl: string | undefined): Plugin {
  if (!siteUrl) throw new Error('Defina VITE_SITE_URL no arquivo .env')
  const url = siteUrl.replace(/\/+$/, '')

  return {
    name: 'galpex-seo',
    transformIndexHtml() {
      return [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(structuredData(url)),
          injectTo: 'head',
        },
      ]
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
      })
    },
  }
}
