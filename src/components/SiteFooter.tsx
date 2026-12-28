import { Link } from 'react-router-dom'

function SiteFooter() {
  return (
    <footer className="border-t border-stroke px-4 pt-14 pb-[max(2.5rem,env(safe-area-inset-bottom))] md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <img src="/logo-hakily-light.png" alt="Hakily" width={1172} height={325} className="h-11 w-auto" loading="lazy" />
          <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-mist">
            Assistant téléphonique IA, automatisations et agents IA pour les TPE &amp; PME.
          </p>
          <a
            href="https://axyagroup.fr"
            target="_blank"
            rel="noopener"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-stroke-2 px-4 py-2 text-[14px] text-ink/85 transition-colors hover:border-blue/40"
          >
            Une marque <strong className="font-semibold">Axya Group</strong>
          </a>
        </div>
        <div>
          <h2 className="mb-4 font-mono text-[12px] font-semibold tracking-[0.14em] text-soft uppercase">Hakily</h2>
          <ul className="flex flex-col gap-2.5 text-[16px]">
            <li><Link className="hover:text-blue" to="/#fonctionnement">Fonctionnement</Link></li>
            <li><Link className="hover:text-blue" to="/offer">Offres et tarifs</Link></li>
            <li><Link className="hover:text-blue" to="/automatisation-ia">Automatisation IA</Link></li>
            <li><Link className="hover:text-blue" to="/assistant-telephonique-conciergerie">Assistant pour conciergeries</Link></li>
            <li><Link className="hover:text-blue" to="/#demo">Démo vocale</Link></li>
            <li><Link className="hover:text-blue" to="/#booking">Contact / rendez-vous</Link></li>
          </ul>
        </div>
        <nav aria-label="Informations du site">
          <h2 className="mb-4 font-mono text-[12px] font-semibold tracking-[0.14em] text-soft uppercase">Informations</h2>
          <ul className="flex flex-col gap-2.5 text-[16px]">
            <li><Link className="hover:text-blue" to="/mentions-legales">Mentions légales</Link></li>
            <li><Link className="hover:text-blue" to="/confidentialite">Confidentialité</Link></li>
            <li><Link className="hover:text-blue" to="/conditions">Conditions et contrat</Link></li>
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-between gap-4 border-t border-stroke pt-6 text-[14px] text-soft">
        <span>© {new Date().getFullYear()} Hakily · Axya Group</span>
        <span>Informations légales à compléter avant publication</span>
      </div>
    </footer>
  )
}

export default SiteFooter
