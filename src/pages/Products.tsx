import { Link } from "react-router-dom"
import { PageIntro } from "../components"
import { products } from "../data/catalog"
import { productSlug } from "../data/topics"

const notes = [
  "A digital human that welcomes, guides, and assists. Your intelligent digital friend.",
  "Shown on your floor, with your people, before it is a rollout.",
  "People, credentials, access, and services, on one identity platform.",
  "Intelligent recognition. Verified identity. Contactless, and liveness-checked.",
]

export default function Products() {
  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-blue.jpg"
        title="Products for the operation."
        lede="Intelligent applications, shown with your people, before any rollout."
      />

      <section className="helps">
        <p className="watermark" aria-hidden="true">products</p>
        <div className="wrap">
          <h2>
            In the operation,
            <br />
            with your people.
          </h2>
          <div className="steps steps-4">
            {products.map((product, index) => (
              <article key={product.title}>
                <span>0{index + 1}</span>
                <h3>{product.title}</h3>
                <p>{notes[index]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="rows">
            {products.map((product) => (
              <Link key={product.title} to={`/products/${productSlug[product.title]}`}>
                <strong>{product.title}</strong>
                <span>{product.body}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="close-band">
        <div className="wrap">
          <h2>See it on your floor.</h2>
          <p>Tell us which product belongs in the environment. We will show it with your people.</p>
          <Link className="pill" to="/about#contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
