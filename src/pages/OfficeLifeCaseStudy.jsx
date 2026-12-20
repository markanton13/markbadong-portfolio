import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { PageMeta } from '../components/PageMeta'

export function OfficeLifeCaseStudy() {
  return (
    <>
      <PageMeta pageKey="officelife" />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div id="top" className="page-shell case-study-shell">
        <Header mode="case-study" />
        <main id="main-content" className="case-study-main">
          <section className="case-hero" aria-labelledby="officelife-title">
            <div className="case-hero-grid">
              <div>
                <a className="case-back-link" href="/#work">← Back to selected work</a>
                <p className="eyebrow">Full-stack operations prototype</p>
                <h1 id="officelife-title">OfficeLife</h1>
                <p className="case-hero-intro">A 3D workspace for training, team operations, and supervised automation</p>
              </div>
              <aside className="case-hero-meta" aria-label="Project details">
                <div><span>My role</span><strong>Product design and development</strong></div>
                <div><span>Status</span><strong>Working prototype</strong></div>
                <div><span>Stack</span><strong>React, Three.js, Express, Socket.IO, SQLite</strong></div>
              </aside>
            </div>
          </section>
          <section className="case-section case-overview" aria-labelledby="officelife-workflow">
            <div className="case-section-heading">
              <p className="eyebrow">Project overview</p>
              <h2 id="officelife-workflow">Making the operations floor visible</h2>
            </div>
            <div className="case-copy">
              <p>I wanted a way to show what happens on an operations floor beyond rows in a tracker. I built OfficeLife, a prototype where people sign in by role and see their avatars move through a shared 3D office as their work status changes. A team lead can review an attendance correction, run a huddle, or coordinate coaching from the same workspace.</p>
              <p>I built the interface with React and Three.js and used Express, Socket.IO, and SQLite to keep status updates in sync. For AI-assisted workflows, I designed an Approval Center that shows what would change and requires an authorized person to approve it before the system acts. The demo uses fictional data, separate from normal workspaces.</p>
            </div>
          </section>
          <section className="case-section case-overview" aria-labelledby="officelife-limits">
            <div className="case-section-heading">
              <p className="eyebrow">What testing showed</p>
              <h2 id="officelife-limits">A completed workflow can still produce a wrong answer</h2>
            </div>
            <div className="case-copy">
              <p>The prototype demonstrates real-time coordination and human approval. In a separate local AI test, the workflow completed, but the model reported incorrect totals from synthetic data. That’s why I’d keep AI-generated reports under human review until they can be checked against the source figures.</p>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
