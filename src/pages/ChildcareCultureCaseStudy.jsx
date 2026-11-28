import { useEffect } from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { ExpandableImage } from '../components/ExpandableImage'
import { PageMeta } from '../components/PageMeta'

const groups = [
  {
    title: 'Website and funnels',
    items: [
      'Childcare Culture & Co. - v2 — nine-page website: Home, About, The 90-Day Culture Transformation Experience™, The Culture Club, Speaking, Speaker Inquiry Thank You, Contact, What’s New, and Foundation First Workbook.',
      'Foundation First Assessment — three-step funnel.',
      'Foundation First Fast Track — one-step funnel.',
      'Foundation First Fast Track Founding Cohort — one-step funnel.',
    ],
  },
  {
    title: 'Workflows I built',
    items: [
      'Sponsorship - Contact Owner Backfill',
      'Sponsorship - Reply Handler',
      'Sponsorship - Stage 1 Lead Routing',
      'Sponsorship - Stage 2 Outreach Sequence',
      'Sponsorship - Stage 3 Transition',
      'TEST - Sponsor Reply Handler',
      'TEST - Sponsorship Reply Tracking',
      'Bust A Move 2027 - Ticket Purchased',
      'Speaker Asset Form & Contract',
    ],
  },
  {
    title: 'Pipelines I built',
    items: [
      'CCCS – Bust A Move – Client Pipeline — three stages.',
      'CCCS - Bust a Move - Sponsorships — ten stages.',
      'Foundation First - Founding Cohort — fourteen stages.',
      '90-Day Experience — three stages.',
    ],
  },
  {
    title: 'Forms, quiz, and community I built',
    items: [
      '[TEST] Contact Us Form',
      '[TEST] Speaker Inquiry Form',
      'Contact Us Form',
      'Culture Club',
      'Foundation First - Founding Cohort Application',
      'Foundation First - Founding Cohort Participation Agreement',
      'Foundation First - Lead Capture',
      'Foundation First - Weekly Session Feedback',
      'Foundation First | Weekly Implementation Report',
      'Foundation First Assessment — 36-question quiz across ROOT, FOUNDATION, DIRECTIVES, CULTURE, EXPERIENCE, and GROWTH.',
      'Foundation First Fast Track — community group.',
    ],
  },
]

const sharedGroups = [
  { title: 'Summit funnels', items: ['Childcare Culture Shock Summit', 'Childcare Culture Shock Summit 2026 Tickets'] },
  { title: 'Community workflows', items: ['Community Access (Childcare Culture & Co.)', 'Community Access (Bust A Move Summit)', 'Community Partners Group', 'Speaker Ambassador Community', 'Team Community Access'] },
  { title: 'Pipeline and groups', items: ['Community Partner pipeline', 'Community Partner group', 'Childcare Culture & Co. | Culture Club group', 'Speaker Ambassador group'] },
]

const figures = [
  { src: 'ghl-website-list.png', alt: 'GoHighLevel website list with the nine-page Childcare Culture and Co. v2 website.', caption: 'The confirmed v2 website has nine pages.' },
  { src: 'ghl-website-pages.png', alt: 'Page cards for Home, About, and the 90-Day Culture Transformation Experience.', caption: 'The website page system in the GoHighLevel editor.' },
  { src: 'ghl-foundation-funnels.png', alt: 'Foundation First funnels and their step counts in GoHighLevel.', caption: 'Three Foundation First funnels, with three, one, and one steps.' },
  { src: 'ghl-sponsorship-routing.png', alt: 'Sponsorship Stage 1 Lead Routing workflow builder.', caption: 'A sponsorship routing workflow showing its opportunity trigger and assignment path.' },
  { src: 'ghl-pipeline.png', alt: 'Foundation First Founding Cohort pipeline with fourteen stages.', caption: 'The Foundation First founding cohort pipeline has fourteen stages.' },
  { src: 'ghl-forms.png', alt: 'Five Foundation First form names in GoHighLevel.', caption: 'Application, agreement, lead capture, feedback, and weekly report forms.' },
  { src: 'ghl-quiz.png', alt: 'Foundation First assessment quiz builder showing a single-choice question and five response options.', caption: 'The assessment uses a consistent five-choice response scale across 36 questions.' },
]

export function ChildcareCultureCaseStudy() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      <PageMeta pageKey="childcareCulture" />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div id="top" className="page-shell case-study-shell">
        <Header mode="case-study" />
        <main id="main-content" className="case-study-main">
          <section className="case-hero">
            <div className="case-hero-grid">
              <div>
                <a className="case-back-link" href="/#work">← Back to selected work</a>
                <p className="eyebrow">Client systems · GoHighLevel</p>
                <h1>Childcare Culture <em>&amp; Co.</em></h1>
                <p className="case-hero-intro">A connected website, Foundation First journey, sponsorship operations, and supporting CRM systems. This record separates assets I built from work I contributed to with the team.</p>
                <div className="case-tag-list" aria-label="Project highlights"><span>9 website pages</span><span>3 Foundation First funnels</span><span>Workflows and pipelines</span><span>Forms and quiz</span></div>
              </div>
              <figure className="case-figure"><ExpandableImage src="/images/projects/childcare-culture/ghl-website-pages.png" alt="Childcare Culture and Co. website pages in GoHighLevel" loading="eager" /><figcaption>Website pages in the GHL editor.</figcaption></figure>
            </div>
          </section>

          <section className="case-section" aria-labelledby="overview-heading">
            <p className="eyebrow">The work</p><h2 id="overview-heading">A connected customer journey</h2>
            <p>The nine-page website introduces the programs and speaking offer. Foundation First funnels, forms, an assessment quiz, a founding cohort pipeline, and a community group support the next steps. Separate sponsorship workflows and pipelines organize lead routing, outreach, replies, ticket purchases, and speaker assets.</p>
            <p>These are implementation artifacts, not performance claims. The screenshots show configuration and page structure without contact records, submissions, or private community content.</p>
            <p><a href="https://childcarecultureco.com/home" target="_blank" rel="noreferrer">Visit the public website ↗</a></p>
          </section>

          <section className="case-section" aria-labelledby="gallery-heading">
            <p className="eyebrow">Selected artifacts</p><h2 id="gallery-heading">Inside the GHL build</h2>
            <div className="case-figure-grid">{figures.map((figure) => <figure className="case-figure" key={figure.src}><ExpandableImage src={`/images/projects/childcare-culture/${figure.src}`} alt={figure.alt} loading="eager" /><figcaption>{figure.caption}</figcaption></figure>)}</div>
          </section>

          <section className="case-section" aria-labelledby="built-heading">
            <p className="eyebrow">Confirmed authorship</p><h2 id="built-heading">Assets I built</h2>
            <p>Names below follow the confirmed GHL inventory. Test assets are identified as tests.</p>
            <div className="case-detail-grid">{groups.map((group) => <div className="case-detail-card" key={group.title}><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}</div>
          </section>

          <section className="case-section" aria-labelledby="shared-heading">
            <p className="eyebrow">Shared work</p><h2 id="shared-heading">Assets I contributed to</h2>
            <p>My contribution across these shared assets involved workflow and design work and bug fixes. This is a shared contribution; the full assets are not presented as my sole build.</p>
            <div className="case-detail-grid">{sharedGroups.map((group) => <div className="case-detail-card" key={group.title}><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}</div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
