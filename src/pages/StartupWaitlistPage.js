import BrandNav from '../components/BrandNav';
import Stack from '../components/Stack';

const startupSections = [
  'Sharp product promise',
  'Email waitlist capture',
  'Feature preview cards',
  'Launch countdown section',
];

const startupStackCards = [
  {
    title: 'Hero Promise',
    label: 'Positioning',
    copy: 'A direct launch message visitors understand in seconds.',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Waitlist Form',
    label: 'Lead capture',
    copy: 'Simple signup flow for collecting early users.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Feature Teaser',
    label: 'Preview',
    copy: 'A compact product story that builds curiosity.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
  },
].map((card) => (
  <div className="stack-card-content" key={card.title}>
    <div className="stack-card-image" style={{ backgroundImage: `url(${card.image})` }} />
    <div className="stack-card-copy">
      <span>{card.label}</span>
      <h3>{card.title}</h3>
      <p>{card.copy}</p>
    </div>
  </div>
));

function StartupWaitlistPage() {
  return (
    <main className="site-shell">
      <BrandNav />
      <section className="detail-page startup-page">
        <div className="detail-copy">
          <p className="eyebrow">Startup waitlist</p>
          <h1>A focused launch page for collecting early users before release.</h1>
          <p>
            This page is designed for founders who need a clean offer, fast credibility, and a
            waitlist form that makes visitors want to join early.
          </p>
          <a className="primary-action" href="mailto:hello@sitecrafterz.com">
            Build this style
          </a>
        </div>
        <div className="detail-preview startup-preview">
          <Stack cards={startupStackCards} sendToBackOnClick mobileClickOnly autoplay pauseOnHover />
        </div>
      </section>

      <section className="section detail-list-section">
        <p className="eyebrow">Included blocks</p>
        <div className="detail-list">
          {startupSections.map((item) => (
            <article className="service-item" key={item}>
              <span></span>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default StartupWaitlistPage;
