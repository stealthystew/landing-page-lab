import { Link } from 'react-router-dom'

const sections = [
  'Hero area for the main value proposition',
  'Service highlights or offer breakdown',
  'Trust section with testimonials, logos, or proof',
  'Call-to-action area for quote requests or contact',
]

export default function SampleLanding() {
  return (
    <main className="preview-page">
      <section className="preview-hero">
        <div className="preview-copy">
          <p className="eyebrow">Sample Preview Route</p>
          <h1>This is the route we can replace with any new landing page concept.</h1>
          <p className="lede">
            Right now it is only a placeholder so the preview pipeline is ready before we start
            design work. Once you want to build a page, we can turn this route into the real draft.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/">
              Back to Project Home
            </Link>
          </div>
        </div>

        <div className="preview-note card">
          <p className="section-label">Typical landing page blocks</p>
          <ul className="list">
            {sections.map((section) => (
              <li key={section}>{section}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
