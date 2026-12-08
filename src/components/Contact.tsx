import { Link } from "react-router-dom"
import { EMAIL } from "../lib/site"

export function Contact() {
  return (
    <section className="section wrap" id="contact">
      <div className="cta">
        <div className="cta-main">
          <h2>A clear next step.</h2>
          <p>
            Tell us the problem. You get a point of view, and a next step.
          </p>
          <a className="btn btn-light" href={`mailto:${EMAIL}`}>
            Start a conversation
          </a>
        </div>
        <div className="cta-side">
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>New engagements</dt>
              <dd>We reply within two working days.</dd>
            </div>
            <div>
              <dt>How we work</dt>
              <dd>With your teams, on site and remotely.</dd>
            </div>
            <div>
              <dt>Your data</dt>
              <dd>
                Handled under our <Link to="/privacy-policy">Privacy Policy</Link>.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
