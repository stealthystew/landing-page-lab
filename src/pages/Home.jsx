import { Link } from 'react-router-dom'

const routes = [
  {
    name: 'Landing Page Preview',
    path: '/preview/sample',
    description: 'A starter route where we can build or replace a landing page and review it live.',
  },
]

const workflow = [
  'Keep all landing page experiments in one repo.',
  'Run one local dev server and review changes instantly in the browser.',
  'Use GitHub for version history and Vercel only when you want a shareable preview URL.',
]

export default function Home() {
  return (
    <main className="shell">
      <section className="hero-panel">
        <p className="eyebrow">Landing Page Lab</p>
        <h1>One reusable repo for future landing pages, redesigns, and live review.</h1>
        <p className="lede">
          This project is set up to be our home base for website experiments. We can swap in
          new concepts, preview them locally on your machine, and iterate fast once you are
          looking at the page in the browser.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="http://localhost:5173" target="_blank" rel="noreferrer">
            Open Local Preview
          </a>
          <Link className="button button-secondary" to="/preview/sample">
            View Sample Route
          </Link>
        </div>
      </section>

      <section className="grid two-col">
        <article className="card">
          <p className="section-label">How we will use this</p>
          <ul className="list">
            {workflow.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <p className="section-label">Preview routes</p>
          <div className="route-list">
            {routes.map((route) => (
              <Link key={route.path} to={route.path} className="route-card">
                <span className="route-name">{route.name}</span>
                <span className="route-path">{route.path}</span>
                <span className="route-description">{route.description}</span>
              </Link>
            ))}
          </div>
        </article>
      </section>
    </main>
  )
}
