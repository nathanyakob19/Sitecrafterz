function BrandNav() {
  const publicPath = process.env.PUBLIC_URL;
  const homePath = publicPath && publicPath !== '.' ? `${publicPath.replace(/\/$/, '')}/` : './';

  return (
    <nav className="topbar" aria-label="Primary navigation">
      <a className="brand" href={homePath} aria-label="SiteCrafterz home">
        <span className="brand-mark">
          <img src={`${homePath}sitecrafterz-mark.png`} alt="" />
        </span>
        <span>SiteCrafterz</span>
      </a>
      <div className="nav-links">
        <a href={`${homePath}#home`}>Home</a>
        <a href={`${homePath}#services`}>Services</a>
        <a href={`${homePath}#work`}>Work</a>
        <a href={`${homePath}#process`}>Process</a>
        <a href={`${homePath}#contact`}>Contact</a>
      </div>
    </nav>
  );
}

export default BrandNav;
