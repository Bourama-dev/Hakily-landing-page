import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Header from '../components/Header'
import Section, { SectionHead } from '../components/Section'
import FAQ from '../components/FAQ'
import type { ServicePageData } from '../data/servicePages'

function ServicePage({ page }: { page: ServicePageData }) {
  const cta = (
    <Link to="/#booking" className="btn-primary">
      {page.cta}
      <span className="arr">
        <ArrowRight className="h-[18px] w-[18px]" />
      </span>
    </Link>
  )

  return (
    <>
      <Header />

      <Section className="!pb-10 pt-36 md:pt-40" contentClassName="max-w-3xl">
        <div className="flex flex-col items-center gap-6 text-center">
          <span className="kicker">
            <b>{page.kicker}</b>
          </span>
          <h1 className="text-[clamp(34px,4.6vw,56px)] leading-[1.06] font-bold tracking-[-0.03em]">
            {page.title} <span className="grad-text">{page.titleAccent}</span>
          </h1>
          <p className="max-w-2xl text-[clamp(17px,1.6vw,20px)] leading-relaxed text-mist">{page.intro}</p>
          {cta}
        </div>
      </Section>

      <Section className="!py-10" contentClassName="max-w-3xl">
        <div className="flex flex-col gap-5">
          {page.blocks.map((block) => (
            <article key={block.title} className="glass p-7 md:p-10">
              <h2 className="text-[clamp(23px,2.6vw,30px)] leading-tight font-bold tracking-tight">{block.title}</h2>
              {block.text && <p className="mt-4 text-[17px] leading-relaxed text-mist">{block.text}</p>}
              {block.items && (
                <ul className="mt-5 flex flex-col gap-3.5">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[17px] leading-relaxed">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-blue" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section contentClassName="max-w-3xl" className="!pt-14">
        <SectionHead title="Questions fréquentes" />
        <FAQ items={page.faq} />
        <div className="mt-12 flex justify-center">{cta}</div>
      </Section>
    </>
  )
}

export default ServicePage
