export default function Navbar() {
  return (
    <header className="site-header">
      <div className="announcement">Buy 2 or more of the same 300 ML fragrance &amp; enjoy up to 10% off <a href="/#collection">Shop offer →</a></div>
      <nav className="site-nav content-width" aria-label="Main navigation">
        <a href="/" className="brand-wordmark" aria-label="HIPNO-SPARK home">HIPNO-SPARK<span>HANDCRAFTED CANDLES</span></a>
        <div className="nav-links"><a href="/#collection">Collection</a><a href="/#about">Our story</a><a href="/#gifting">Gifting</a><a href="/amazon-catalogue">Catalogue</a></div>
        <a className="nav-contact" href="/#contact">Contact <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}
