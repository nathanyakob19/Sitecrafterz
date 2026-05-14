import BrandNav from '../components/BrandNav';
import Stack from '../components/Stack';

const salonSections = [
  'Service menu and pricing',
  'Before and after gallery',
  'WhatsApp booking CTA',
  'Location and opening hours',
];

const salonStackCards = [
  {
    title: 'Service Menu',
    label: 'Pricing',
    copy: 'Clear packages, add-ons, and starting prices.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Beauty Gallery',
    label: 'Proof',
    copy: 'Before and after visuals built for quick trust.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Booking CTA',
    label: 'Conversion',
    copy: 'WhatsApp and appointment buttons always easy to reach.',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80',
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

function SalonLandingPage() {
  return (
    <main className="site-shell">
      <BrandNav />
      <section className="detail-page salon-page">
        <div className="detail-copy">
          <p className="eyebrow">Salon landing page</p>
          <h1>A premium booking page for salons, beauty studios, and artists.</h1>
          <p>
            This direction is built to turn Instagram visitors into appointment requests with
            clear services, proof, location trust, and a direct booking path.
          </p>
          <a className="primary-action" href="mailto:hello@sitecrafterz.com">
            Build this style
          </a>
        </div>
        <div className="detail-preview beauty-preview">
          <Stack cards={salonStackCards} sendToBackOnClick mobileClickOnly autoplay pauseOnHover />
        </div>
      </section>

      <section className="section detail-list-section">
        <p className="eyebrow">Included blocks</p>
        <div className="detail-list">
          {salonSections.map((item) => (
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

export default SalonLandingPage;
