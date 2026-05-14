import './App.css';

const services = [
  'Instagram landing pages',
  'Portfolio websites',
  'Booking and enquiry flows',
  'Brand refresh kits',
];

const projects = [
  {
    title: 'Creator portfolio',
    type: 'Personal brand',
    copy: 'A visual-first profile with services, testimonials, reels, and a fast enquiry path.',
  },
  {
    title: 'Salon landing page',
    type: 'Local business',
    copy: 'A premium single-page site built around bookings, location trust, and social proof.',
  },
  {
    title: 'Startup waitlist',
    type: 'Launch page',
    copy: 'A sharp pre-launch page with offer clarity, lead capture, and conversion tracking.',
  },
];

const process = ['Discover', 'Design', 'Build', 'Launch'];

function App() {
  return (
    <main className="site-shell">
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="SiteCrafterz home">
          <span className="brand-mark">S</span>
          <span>SiteCrafterz</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Freelance web design studio</p>
          <h1>Websites that make small brands look ready for big attention.</h1>
          <p className="hero-text">
            SiteCrafterz designs clean, scroll-stopping portfolio and Instagram landing pages
            for creators, founders, freelancers, and local businesses.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="https://instagram.com/sitecrafterz" target="_blank" rel="noreferrer">
              DM on Instagram
            </a>
            <a className="secondary-action" href="#work">
              See the style
            </a>
          </div>
        </div>

        <div className="hero-showcase" aria-label="SiteCrafterz website preview">
          <div className="browser-bar">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="preview-grid">
            <div className="preview-panel main-preview">
              <p>Launch-ready site</p>
              <strong>7 day delivery</strong>
            </div>
            <div className="preview-panel accent-preview">
              <p>Brand polish</p>
              <strong>Identity + UI</strong>
            </div>
            <div className="preview-panel dark-preview">
              <p>Enquiry flow</p>
              <strong>Turn visits into leads</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="proof-strip" aria-label="SiteCrafterz highlights">
        <div>
          <strong>01</strong>
          <span>Strategy before pixels</span>
        </div>
        <div>
          <strong>02</strong>
          <span>Mobile-first layouts</span>
        </div>
        <div>
          <strong>03</strong>
          <span>Fast handoff and support</span>
        </div>
      </section>

      <section className="section split-section" id="services">
        <div>
          <p className="eyebrow">What we craft</p>
          <h2>Everything your brand needs to feel credible at first glance.</h2>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-item" key={service}>
              <span></span>
              <h3>{service}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading">
          <p className="eyebrow">Selected directions</p>
          <h2>Portfolio concepts with a premium, social-ready feel.</h2>
        </div>
        <div className="work-grid">
          {projects.map((project) => (
            <article className="work-card" key={project.title}>
              <div className="work-visual">
                <span>{project.type}</span>
              </div>
              <div>
                <h3>{project.title}</h3>
                <p>{project.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section process-section">
        <p className="eyebrow">How it works</p>
        <div className="process-track">
          {process.map((step, index) => (
            <div className="process-step" key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow">Ready when you are</p>
          <h2>Tell us what you sell. We’ll make the page look like it already works.</h2>
        </div>
        <a className="primary-action" href="mailto:hello@sitecrafterz.com">
          Start a project
        </a>
      </section>
    </main>
  );
}

export default App;
