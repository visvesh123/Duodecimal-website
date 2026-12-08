import type { MouseEvent } from "react"
import { PageIntro } from "../components"
import { privacy, privacyMeta, type Block } from "../data/privacy"
import { slugify } from "../lib/slug"

function renderBlock(block: Block, key: number) {
  if ("h" in block) return <h3 key={key}>{block.h}</h3>
  if ("ul" in block)
    return (
      <ul key={key}>
        {block.ul.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  return <p key={key}>{block.p}</p>
}

function sectionId(title: string) {
  return `section-${slugify(title)}`
}

function goToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  history.replaceState(null, "", `#${id}`)
}

export default function Privacy() {
  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-lattice.jpg"
        title="Privacy Policy"
        lede={`${privacyMeta.entity}. Last updated ${privacyMeta.updated}.`}
      />

      <section className="legal wrap">
        <nav className="legal-toc" aria-label="Sections">
          <p>On this page</p>
          {privacy.map((clause) => {
            const id = sectionId(clause.title)
            return (
              <a key={clause.title} href={`#${id}`} onClick={(event) => goToSection(event, id)}>
                {clause.title}
              </a>
            )
          })}
        </nav>
        <article className="legal-body">
          {privacy.map((clause) => (
            <section key={clause.title} id={sectionId(clause.title)}>
              <h2>{clause.title}</h2>
              {clause.blocks.map(renderBlock)}
            </section>
          ))}
        </article>
      </section>
    </main>
  )
}
