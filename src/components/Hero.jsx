import "./Hero.css";
import logoSrcSet from "../assets/hero/migshot-logo-truck.png?w=480;845&format=webp&quality=72&as=srcset";
import logoSrc from "../assets/hero/migshot-logo-truck.png?w=845&format=webp&quality=72";
import { SHOP } from "../data/shop";
import { reviewSummary } from "../data/reviews";
import { PhoneIcon, TextIcon, QuoteIcon, PinIcon } from "./icons/Icons";

function Hero() {
  const rating = reviewSummary();
  return (
    <section id="top" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <img
          src={logoSrc}
          srcSet={logoSrcSet}
          sizes="(max-width: 860px) 100vw, 760px"
          width="845"
          height="628"
          alt="Migshot Auto Solutions logo: a custom painted blue pickup with purple and orange flames"
          className="hero__logo"
          fetchPriority="high"
          decoding="async"
        />

        <h1 className="hero__title">
          Auto Body, Paint &amp; Fleet Repair
          <span className="hero__where">Philadelphia &amp; the Tri-State Area</span>
        </h1>
        <p className="hero__tagline">We make your paint ideas into a reality.</p>

        {rating && (
          <p className="hero__rating">
            <span className="hero__rating-stars" aria-hidden="true">
              {"★".repeat(Math.round(Number(rating.average)))}
            </span>
            <span>
              <strong>{rating.average}</strong> from{" "}
              <a href={SHOP.googleListingUrl} target="_blank" rel="noopener noreferrer">
                Google reviews
              </a>
            </span>
          </p>
        )}

        <p className="hero__sub">
          Collision damage, dents, cracked bumpers, curb rash, foggy
          headlights, or a whole new color. Insurance claims and fleet
          accounts welcome.
        </p>

        <div className="hero__actions">
          <a href={SHOP.phoneHref} className="btn btn--primary hero__btn">
            <PhoneIcon size={20} />
            Call {SHOP.phoneDisplay}
          </a>
          <a href={SHOP.smsHref} className="btn btn--outline hero__btn">
            <TextIcon size={20} />
            Text Us Photos
          </a>
          <a href="#contact" className="btn btn--ghost hero__btn">
            <QuoteIcon size={20} />
            Free Quote
          </a>
        </div>

        <ul className="hero__facts">
          <li>20+ years experience</li>
          <li>Insurance work</li>
          <li>
            <a href="#fleet">Fleet accounts</a>
          </li>
          <li>Towing available</li>
          <li>
            <a href="#financing">Payment plans</a>
          </li>
        </ul>

        <a
          className="hero__address"
          href={SHOP.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <PinIcon size={18} />
          {SHOP.street}, {SHOP.cityLine}
        </a>
      </div>
    </section>
  );
}

export default Hero;
