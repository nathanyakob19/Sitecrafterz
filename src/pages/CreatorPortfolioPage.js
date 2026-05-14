import BrandNav from '../components/BrandNav';
import Stack from '../components/Stack';
import { creatorPortfolios } from '../data/siteData';

const creatorStackCards = creatorPortfolios.slice(0, 4).map((portfolio) => (
  <div className="stack-card-content" key={portfolio.name}>
    <div className="stack-card-image" style={{ backgroundImage: `url(${portfolio.image})` }} />
    <div className="stack-card-copy">
      <span>{portfolio.category}</span>
      <h3>{portfolio.name}</h3>
      <p>{portfolio.offer}</p>
    </div>
  </div>
));

function CreatorPortfolioPage() {
  return (
    <main className="site-shell">
      <BrandNav />
      <section className="creator-page creator-standalone">
        <div className="creator-heading">
          <p className="eyebrow">Creator portfolio page</p>
          <h1>Choose the portfolio style that fits your creator brand.</h1>
          <p>
            Browse different portfolio directions for creators, coaches, artists, and
            freelancers before we build your final SiteCrafterz page.
          </p>
        </div>

        <div className="page-stack-showcase">
          <Stack
            cards={creatorStackCards}
            sendToBackOnClick
            mobileClickOnly
            autoplay
            pauseOnHover
            autoplayDelay={3400}
          />
        </div>

        <div className="portfolio-browser" aria-label="Creator portfolio examples">
          {creatorPortfolios.map((portfolio, index) => (
            <article className="creator-card" key={portfolio.name}>
              <div className="creator-shot" style={{ backgroundImage: `url(${portfolio.image})` }}>
                <span>{portfolio.category}</span>
              </div>
              <div className="creator-card-body">
                <div>
                  <span className="creator-number">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{portfolio.name}</h3>
                </div>
                <p>{portfolio.mood}</p>
                <strong>{portfolio.offer}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default CreatorPortfolioPage;
