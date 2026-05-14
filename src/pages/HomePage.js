import BrandNav from '../components/BrandNav';
import Stack from '../components/Stack';
import { stackLinkGroups } from '../data/stackLinks';
import { process, projects, services } from '../data/siteData';

const publicSitesProject = {
  title: 'Public sites',
  type: 'Live websites',
  copy: 'Published client and studio projects with real links you can preview.',
};

function normalizeLink(link) {
  if (link.startsWith('mailto:') || link.startsWith('tel:') || /^https?:\/\//i.test(link)) {
    return link;
  }

  return `https://${link}`;
}

function createStackCards(projectTitle) {
  return (stackLinkGroups[projectTitle] ?? []).map((card) => (
    <div className="stack-card-content" key={card.title}>
      <div className="stack-card-image" style={{ backgroundImage: `url(${card.image})` }} />
      <div className="stack-card-copy">
        <a className="stack-card-link" href={normalizeLink(card.link)} target="_blank" rel="noreferrer">
          Preview link
        </a>
      </div>
    </div>
  ));
}

function HomePage() {
  const selectedProjects = [...projects, publicSitesProject];
  const publicPath = process.env.PUBLIC_URL;
  const assetPath = publicPath && publicPath !== '.' ? publicPath : '.';

  return (
    <main className="site-shell">
      <BrandNav />

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="hero-logo" aria-hidden="true">
            <img src={`${assetPath}/sitecrafterz-mark.png`} alt="" />
          </div>
          <p className="eyebrow">Freelance app and web studio</p>
          <h1>Digital products that make small brands look ready for big attention.</h1>
          <p className="hero-text">
            SiteCrafterz builds clean web apps, mobile apps, desktop apps, portfolio sites,
            and landing pages for creators, founders, freelancers, and local businesses.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="https://instagram.com/sitecrafterz" target="_blank" rel="noreferrer">
              DM on Instagram
            </a>
            <a className="secondary-action" href="#work">
              See the style
            </a>
            <a className="secondary-action" href="#work">
              Browse portfolios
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
              <p>Launch-ready product</p>
              <strong>7 day delivery</strong>
            </div>
            <div className="preview-panel accent-preview">
              <p>App polish</p>
              <strong>UI + flows</strong>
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
          <h2>Everything your brand needs to feel credible across web, mobile, and desktop.</h2>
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
          <div>
            <p className="eyebrow">Selected directions</p>
            <h2>Portfolio concepts with a premium, social-ready feel.</h2>
          </div>
        </div>
        <div className="work-grid">
          {selectedProjects.map((project) => (
            <article className="work-card work-stack-card" key={project.title}>
              <div className="work-stack-preview">
                <Stack
                  cards={createStackCards(project.title === 'Public sites' ? 'public sites' : project.title)}
                  sendToBackOnClick
                  mobileClickOnly
                  autoplay
                  pauseOnHover
                  autoplayDelay={3600}
                />
              </div>
              <div>
                <span className="work-type">{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section process-section" id="process">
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
          <h2>Tell us what you sell. We'll make the page look like it already works.</h2>
          <div className="contact-details" aria-label="Contact details">
            <a href="mailto:codebros20236@gmail.com">codebros20236@gmail.com</a>
            <a href="https://instagram.com/sitecrafterz" target="_blank" rel="noreferrer">
              @sitecrafterz
            </a>
            <span>Web apps | Mobile apps | Desktop apps</span>
          </div>
        </div>
        <a className="primary-action" href="mailto:codebros20236@gmail.com">
          Start a project
        </a>
      </section>
    </main>
  );
}

export default HomePage;
