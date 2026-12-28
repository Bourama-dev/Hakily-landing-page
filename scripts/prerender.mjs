// Génère un fichier HTML complet par page après le build : le texte est lisible
// sans JavaScript, et chaque page a son titre, sa description et son adresse officielle.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const BASE = 'https://hakily.fr'
const DIST = path.resolve('dist')
const SSR = path.resolve('dist-ssr')

const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${BASE}/#organisation`,
  name: 'Hakily',
  url: `${BASE}/`,
  logo: `${BASE}/logo-hakily.png`,
  image: `${BASE}/logo-hakily.png`,
  description: 'Assistant téléphonique IA, automatisations et agents IA pour les TPE & PME.',
  address: { '@type': 'PostalAddress', addressLocality: 'Orléans', addressCountry: 'FR' },
  areaServed: { '@type': 'Country', name: 'France' },
  parentOrganization: { '@type': 'Organization', name: 'Axya Group', url: 'https://axyagroup.fr/' },
}

const services = ['Assistant téléphonique IA', 'Automatisation métier', 'Agent IA sur mesure'].map((name) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  provider: { '@id': `${BASE}/#organisation` },
}))

const { render, servicePages, homeFaq, offerFaq } = await import(pathToFileURL(path.join(SSR, 'entry-server.js')).href)

const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
})

const pages = [
  {
    url: '/',
    title: 'Hakily | Assistant téléphonique IA pour TPE et PME',
    description:
      'Hakily répond aux appels de ton entreprise, qualifie les demandes et t’envoie un SMS récapitulatif. Automatisations et agents IA sur mesure pour TPE et PME.',
    jsonLd: [organization, ...services, faqSchema(homeFaq)],
  },
  {
    url: '/offer',
    title: 'Prix d’un assistant téléphonique IA pour TPE et PME | Hakily',
    description:
      'Comment est fixé le prix d’un assistant téléphonique IA : mise en service, abonnement mensuel, minutes incluses selon tes appels. Sur devis, sans durée minimale.',
    jsonLd: [organization, ...services, faqSchema(offerFaq)],
  },
  ...servicePages.map((p) => ({
    url: p.path,
    title: p.seoTitle,
    description: p.seoDescription,
    jsonLd: [
      organization,
      { '@context': 'https://schema.org', '@type': 'Service', name: p.service, description: p.seoDescription, url: BASE + p.path, provider: { '@id': `${BASE}/#organisation` } },
      faqSchema(p.faq),
    ],
  })),
  { url: '/confirmation', title: 'Rendez-vous confirmé | Hakily', noindex: true },
  // À repasser en indexable dès que les vraies informations légales sont renseignées
  { url: '/mentions-legales', title: 'Mentions légales | Hakily', noindex: true },
  { url: '/confidentialite', title: 'Confidentialité | Hakily', noindex: true },
  { url: '/conditions', title: 'Conditions et contrat | Hakily', noindex: true },
  { url: '/404', title: 'Page introuvable | Hakily', noindex: true, file: '404.html' },
]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function head({ url, title, description, noindex, jsonLd = [] }) {
  const tags = [`<title>${esc(title)}</title>`]
  if (noindex) return [...tags, '<meta name="robots" content="noindex, follow" />'].join('\n    ')
  const canonical = BASE + url
  tags.push(
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Hakily" />',
    '<meta property="og:locale" content="fr_FR" />',
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${BASE}/logo-hakily.png" />`,
    '<meta name="twitter:card" content="summary" />',
    ...jsonLd.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
  )
  return tags.join('\n    ')
}

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
for (const marker of ['<!--seo-->', '<!--app-->']) {
  if (!template.includes(marker)) throw new Error(`Repère ${marker} absent de index.html`)
}

for (const page of pages) {
  const html = template.replace('<!--seo-->', () => head(page)).replace('<!--app-->', () => render(page.url))
  const file = path.join(DIST, page.file ?? path.join(page.url, 'index.html'))
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  console.log(`page générée : ${page.url}`)
}

fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .filter((p) => !p.noindex)
    .map((p) => `  <url><loc>${BASE}${p.url}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
)
fs.rmSync(SSR, { recursive: true, force: true })
