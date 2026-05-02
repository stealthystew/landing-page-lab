import { useEffect } from 'react'

const serviceAreas = [
  'Hamilton',
  'Dundas',
  'Ancaster',
  'Burlington',
  'Oakville',
  'Stoney Creek',
  'Waterdown',
  'Flamborough',
]

const faqJson = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How long does a pool liner replacement take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most projects include a measurement stage, ordering lead time, and an installation day. The on-site replacement is typically completed quickly once the liner arrives and prep is finished.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you replace liners for complex pool shapes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We handle custom shapes, stairs, benches, and deep-end transitions that require detailed measuring and careful fitting.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I choose the liner pattern?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We provide multiple liner pattern options and help you choose one that suits your backyard style and budget.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you repair the pool floor before installing the liner?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'If floor or wall prep is needed, we address it before installation so the new liner sits properly and lasts longer.',
      },
    },
    {
      '@type': 'Question',
      name: 'When is the best time to replace a liner?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Spring and early summer are common, but replacement can be planned whenever your liner shows leaks, brittleness, pulling, or heavy wear.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need to be home?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Usually only for key steps such as confirmation and access. We communicate each stage clearly so scheduling is straightforward.',
      },
    },
  ],
}

const serviceJson = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Pool Liner Replacement',
  serviceType: 'Inground Pool Liner Replacement',
  provider: {
    '@type': 'LocalBusiness',
    name: 'Dundas Valley Pools',
    areaServed: serviceAreas,
  },
  areaServed: serviceAreas,
  description:
    'Custom pool liner measurement and installation for inground vinyl pools, including complex shapes, stairs and custom features.',
  offers: { '@type': 'Offer', priceSpecification: 'Quote-based' },
}

function Seo() {
  useEffect(() => {
    document.title = 'Pool Liner Replacement in Hamilton & Burlington | Dundas Valley Pools'

    const setMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', name)
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', content)
    }

    setMeta(
      'description',
      'Dundas Valley Pools provides custom-fit inground pool liner replacement in Hamilton, Dundas, Ancaster, Burlington, Oakville and surrounding areas. Request a liner quote today.',
    )
    setMeta(
      'keywords',
      'pool liner replacement Hamilton, pool liner replacement Burlington, inground pool liner replacement, custom pool liner installation, Dundas pool liner replacement',
    )

    const addJsonLd = (id, data) => {
      let tag = document.getElementById(id)
      if (!tag) {
        tag = document.createElement('script')
        tag.type = 'application/ld+json'
        tag.id = id
        document.head.appendChild(tag)
      }
      tag.textContent = JSON.stringify(data)
    }

    addJsonLd('service-schema', serviceJson)
    addJsonLd('faq-schema', faqJson)
  }, [])

  return null
}

export default function App() {
  return (
    <>
      <Seo />

      <header className="hero">
        <div className="container hero-wrap">
          <div>
            <h1>Pool Liner Replacement in Hamilton, Burlington &amp; Surrounding Areas</h1>
            <p className="muted">
              Custom-fit inground pool liners installed properly - measured carefully,
              installed cleanly, and built to make your backyard feel fresh again.
            </p>
            <ul>
              <li>Custom liner measurements</li>
              <li>Complex shapes, stairs, and step sections</li>
              <li>Old liner removal and floor/wall prep</li>
              <li>Professional installation and startup support</li>
              <li>
                Serving Hamilton, Dundas, Burlington, Ancaster, Oakville &amp; surrounding
                areas
              </li>
            </ul>
            <div className="cta-row">
              <a className="btn btn-primary" href="#quote-form">
                Request a Liner Quote
              </a>
              <a className="btn btn-secondary" href="tel:+19050000000">
                Call / Text for Pricing
              </a>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=1200&q=80"
            alt="Clean residential inground pool with new blue liner in a landscaped backyard"
          />
        </div>
      </header>

      <div className="container trust">
        <div className="card trust-grid">
          <div className="trust-item">Local Pool Specialists</div>
          <div className="trust-item">Custom-Fit Liners</div>
          <div className="trust-item">Clean Installations</div>
          <div className="trust-item">Clear Communication</div>
        </div>
      </div>

      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>Is your pool liner faded, wrinkled, leaking, or pulling away?</h2>
            <p>
              Visible fading, brittle vinyl, tears, wrinkles, staining, or water loss are
              common signs a liner is nearing end-of-life. If your liner is pulling out of
              track or leaking, a properly measured replacement can protect the pool
              structure and restore appearance.
            </p>
          </div>

          <div className="card content-card">
            <h3>Common warning signs</h3>
            <ul>
              <li>Noticeable fading and staining</li>
              <li>Wrinkles and shifting vinyl</li>
              <li>Tears, pinholes, and water loss</li>
              <li>Liner bead pulling from track</li>
              <li>Brittle texture or cracking</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-tight-top">
        <div className="container">
          <h2>A New Liner Can Make an Old Pool Feel New Again</h2>
          <div className="ba-wrap">
            <div className="card content-card">
              <img
                src="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80"
                alt="Older inground vinyl pool surface with faded liner and wear"
              />
              <p className="caption">Before: worn, faded liner with visible age.</p>
            </div>

            <div className="card content-card">
              <img
                src="https://images.unsplash.com/photo-1621274116094-27f138fce53e?auto=format&fit=crop&w=1200&q=80"
                alt="Refreshed residential pool with crisp waterline and newly installed liner"
              />
              <p className="caption">After: refreshed look with a clean, custom-fit liner.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>The Liner Is Only as Good as the Measurement and Install</h2>
            <p>
              Even premium liner material can fail early if measurements or prep are rushed.
              Accurate dimensions, floor/wall prep, and experienced fitting help avoid
              wrinkles, stress points, and premature wear.
            </p>
          </div>

          <div>
            <h2>Have Stairs, Benches, or a Complex Pool Shape? We Can Help.</h2>
            <p>
              Custom pools, older shells, deep-end slope transitions, integrated steps, and
              specialty weld sections require tighter tolerances and more installation
              precision. We plan these details upfront so your liner fits and performs
              correctly.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tight-top">
        <div className="container">
          <h2>Our Pool Liner Replacement Process</h2>
          <div className="grid-3 steps">
            <div className="card step">
              <h3>Send Photos / Request Quote</h3>
              <p>Share pool photos and details to start planning.</p>
            </div>
            <div className="card step">
              <h3>Site Visit &amp; Measurement</h3>
              <p>We confirm dimensions and discuss options onsite.</p>
            </div>
            <div className="card step">
              <h3>Liner Selection &amp; Ordering</h3>
              <p>Choose your preferred pattern and finalize specifications.</p>
            </div>
            <div className="card step">
              <h3>Removal, Prep &amp; Installation</h3>
              <p>Old liner removal plus floor and wall prep before fitment.</p>
            </div>
            <div className="card step">
              <h3>Fill, Startup &amp; Final Checks</h3>
              <p>Final inspection, fit checks, and startup guidance.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Choose a Liner Pattern That Fits Your Backyard</h2>
          <div className="grid-4">
            <div className="card content-card">
              <h3>Classic Blue Tile</h3>
              <p className="muted">Timeless, clean water tone.</p>
            </div>
            <div className="card content-card">
              <h3>Slate Ripple</h3>
              <p className="muted">Modern texture-inspired finish.</p>
            </div>
            <div className="card content-card">
              <h3>Marble Sand</h3>
              <p className="muted">Soft, warm backyard aesthetic.</p>
            </div>
            <div className="card content-card">
              <h3>Deep Lagoon</h3>
              <p className="muted">Rich blue depth effect.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight-top">
        <div className="container grid-2">
          <div>
            <h2>What Does a Pool Liner Replacement Cost?</h2>
            <p>
              Every project is quote-based. Cost depends on pool size, shape, depth profile,
              step and bench details, chosen liner pattern, wall/floor condition, fitting
              replacements, site access, and any required repairs.
            </p>
          </div>

          <div className="card" id="quote-form">
            <form>
              <h3>Request a Liner Quote</h3>
              <div className="form-grid">
                <div>
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" />
                </div>
                <div>
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" />
                </div>
                <div>
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" />
                </div>
                <div>
                  <label htmlFor="address">Address / City</label>
                  <input id="address" name="address" />
                </div>
                <div>
                  <label htmlFor="pool-type">Pool type</label>
                  <input id="pool-type" name="pool-type" />
                </div>
                <div>
                  <label htmlFor="pool-size">Approximate pool size</label>
                  <input id="pool-size" name="pool-size" />
                </div>
                <div className="full">
                  <label htmlFor="features">Does the pool have stairs or custom features?</label>
                  <input id="features" name="features" />
                </div>
                <div className="full">
                  <label htmlFor="photos">Upload photos placeholder</label>
                  <input
                    id="photos"
                    name="photos"
                    placeholder="Photo upload integration placeholder"
                  />
                </div>
                <div className="full">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" />
                </div>
                <div className="full">
                  <label htmlFor="timeline">Preferred timeline</label>
                  <input id="timeline" name="timeline" />
                </div>
              </div>
              <p>
                <button className="btn btn-primary" type="button">
                  Submit Quote Request
                </button>
              </p>
              <p className="muted">
                Prefer a faster response? <a href="tel:+19050000000">Call or text us</a>.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="section faq">
        <div className="container grid-2">
          <div>
            <h2>Frequently Asked Questions</h2>
            <details>
              <summary>How long does a pool liner replacement take?</summary>
              <p>
                Most jobs include measurement, manufacturing lead time, and a dedicated
                install window once the liner arrives.
              </p>
            </details>
            <details>
              <summary>Do you replace liners for complex pool shapes?</summary>
              <p>
                Yes, including custom profiles, step sections, benches, and deep-end
                transitions.
              </p>
            </details>
            <details>
              <summary>Can I choose the liner pattern?</summary>
              <p>Absolutely. We help you compare patterns that fit your style and budget.</p>
            </details>
          </div>

          <div>
            <details>
              <summary>Do you repair the pool floor before installing the liner?</summary>
              <p>Yes, prep and repair are addressed as needed to support a proper fit.</p>
            </details>
            <details>
              <summary>When is the best time to replace a liner?</summary>
              <p>
                Any time major wear appears. Spring scheduling is common, but planning ahead
                helps secure preferred timing.
              </p>
            </details>
            <details>
              <summary>Do I need to be home?</summary>
              <p>
                Usually only for key confirmations and access. We keep communication clear
                throughout the project.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="section section-tight-top">
        <div className="container">
          <h2>Service Area</h2>
          <p>
            We provide inground pool liner replacement services across Hamilton, Dundas,
            Ancaster, Burlington, Oakville, Stoney Creek, Waterdown, Flamborough, and
            surrounding communities.
          </p>
          <div className="service-list">
            {serviceAreas.map((area) => (
              <span key={area} className="pill">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section final-cta section-tight-top">
        <div className="container card content-card">
          <h2>Ready to Make Your Pool Look New Again?</h2>
          <p>
            Talk with Dundas Valley Pools about your liner replacement project and get a
            clear, practical quote.
          </p>
          <a className="btn btn-primary" href="#quote-form">
            Request a Pool Liner Quote
          </a>
        </div>
      </section>

      <div className="mobile-sticky">
        <a className="btn-primary" href="#quote-form">
          Request Quote
        </a>
        <a className="btn-secondary" href="tel:+19050000000">
          Call / Text
        </a>
      </div>
    </>
  )
}
