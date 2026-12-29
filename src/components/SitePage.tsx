import Image from "next/image";
import Link from "next/link";
import type { SiteDictionary } from "@/content/site";
import { CONTACT } from "@/content/site";
import { Header } from "./Header";
import { ServicesExplorer } from "./ServicesExplorer";
import { WorkshopGallery } from "./WorkshopGallery";
import { QuoteForm } from "./QuoteForm";
import { CopyEmailButton } from "./CopyEmailButton";
import { MobileStickyBar } from "./MobileStickyBar";
import { ArrowRightIcon, MailIcon, PhoneIcon } from "./Icons";

export function SitePage({ dict }: { dict: SiteDictionary }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "STEM",
    description: dict.meta.description,
    telephone: CONTACT.phoneDisplay,
    email: CONTACT.email,
    foundingDate: "1995",
    address: {
      "@type": "PostalAddress",
      streetAddress: 'Western Industrial Zone, bul. "3-ti Mart" 38',
      addressLocality: "Ruse",
      postalCode: "7000",
      addressCountry: "BG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CONTACT.lat,
      longitude: CONTACT.lng,
    },
    openingHours: "Mo-Fr 09:00-17:00",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header dict={dict} />

      <main id="main-content">
        {/* 1. HERO */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-bg" aria-hidden="true">
            <Image
              src="/images/workshop-doors.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="hero-img"
            />
            <div className="hero-scrim" />
          </div>

          <div className="container hero-content">
            <div className="hero-top-row">
              {/* <div className="hero-logo-plate">
                <img
                  src="/stem-logo.svg"
                  alt="STEM"
                  width={112}
                  height={26}
                />
              </div> */}
              {/* <span className="hero-badge">
                <span className="hero-badge-dot" aria-hidden="true" />
                {dict.hero.badge}
              </span> */}
            </div>

            <h1 id="hero-heading" className="hero-title">
              {dict.hero.titleLine1}
              <span className="hero-title-accent">{dict.hero.titleLine2}</span>
            </h1>

            <p className="hero-subtitle">{dict.hero.subtitle}</p>

            <div className="hero-actions">
              <a href="#quote" className="btn btn-light">
                {dict.hero.primaryCta}
                <ArrowRightIcon size={17} />
              </a>
              <a href={CONTACT.phoneHref} className="btn btn-ghost-dark">
                <PhoneIcon size={16} />
                {dict.hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="hero-specs">
            <div className="container hero-specs-grid">
              {dict.hero.specs.map((spec) => (
                <div key={spec.label} className="hero-spec-item">
                  <span className="hero-spec-label">{spec.label}</span>
                  <span className="hero-spec-value">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. SERVICES */}
        <section
          id="services"
          className="section section-stone"
          aria-labelledby="services-heading"
        >
          <div className="container">
            <span className="eyebrow">{dict.services.eyebrow}</span>
            <h2 id="services-heading" className="section-title">
              {dict.services.title}
            </h2>
            <p className="section-subtitle">{dict.services.subtitle}</p>
            <ServicesExplorer dict={dict} />
          </div>
        </section>

        {/* 3. ABOUT */}
        <section id="about" className="section" aria-labelledby="about-heading">
          <div className="container">
            <div className="about-header">
              <div>
                <span className="eyebrow">{dict.about.eyebrow}</span>
                <h2 id="about-heading" className="section-title">
                  {dict.about.title}
                </h2>
              </div>
              <p className="section-subtitle" style={{ marginTop: 0 }}>
                {dict.about.lead}
              </p>
            </div>

            <div className="about-bento">
              <div className="bento-since reveal">
                <div>
                  <span className="bento-since-label">
                    {dict.about.sinceLabel}
                  </span>
                  <div className="bento-since-year">{dict.about.sinceValue}</div>
                </div>
                <p className="bento-since-text">{dict.about.sinceText}</p>
              </div>

              <div className="bento-photo reveal">
                <Image
                  src="/images/finished-parts.png"
                  alt={dict.about.imageAlt}
                  fill
                  sizes="(max-width: 680px) 100vw, 66vw"
                  className="bento-photo-img"
                />
                <span className="bento-photo-caption">
                  {dict.about.imageCaption}
                </span>
              </div>

              {dict.about.pillars.map((pillar, i) => (
                <div key={pillar.title} className="bento-pillar reveal">
                  <span className="bento-pillar-idx">
                    0{i + 1}
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WORKSHOP GALLERY */}
        <section
          id="workshop"
          className="section section-dark"
          aria-labelledby="workshop-heading"
        >
          <div className="container">
            <span className="eyebrow">{dict.workshop.eyebrow}</span>
            <h2 id="workshop-heading" className="section-title">
              {dict.workshop.title}
            </h2>
            <p className="section-subtitle">{dict.workshop.subtitle}</p>
            <WorkshopGallery dict={dict} />
            {dict.workshop.galleryFootnote ? (
              <p className="section-subtitle workshop-gallery-footnote">
                {dict.workshop.galleryFootnote}
              </p>
            ) : null}
          </div>
        </section>

        {/* 5. HOW TO ORDER */}
        <section
          id="order"
          className="section section-stone"
          aria-labelledby="order-heading"
        >
          <div className="container">
            <span className="eyebrow">{dict.order.eyebrow}</span>
            <h2 id="order-heading" className="section-title">
              {dict.order.title}
            </h2>
            <p className="section-subtitle">{dict.order.subtitle}</p>

            <div className="steps-grid">
              {dict.order.steps.map((step) => (
                <article key={step.num} className="step-card reveal">
                  <span className="step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. QUOTE FORM */}
        <section id="quote" className="section" aria-labelledby="quote-heading">
          <div className="container">
            <div className="quote-shell reveal">
              <div className="quote-aside">
                <div>
                  <span className="eyebrow">{dict.quote.eyebrow}</span>
                  <h2 id="quote-heading">{dict.quote.title}</h2>
                  <p className="quote-aside-sub">{dict.quote.subtitle}</p>
                </div>

                <div className="quote-direct">
                  <span className="quote-direct-title">
                    {dict.quote.directTitle}
                  </span>
                  <a href={CONTACT.phoneHref} className="quote-direct-link">
                    <PhoneIcon size={18} />
                    {CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="quote-direct-link"
                    style={{ fontSize: "1rem", fontWeight: 600 }}
                  >
                    <MailIcon size={17} />
                    {CONTACT.email}
                  </a>
                  <span className="quote-direct-hours">
                    {dict.quote.hoursLabel}: {dict.quote.hoursValue}
                  </span>
                </div>
              </div>

              <div className="quote-form-wrap">
                <QuoteForm dict={dict} />
              </div>
            </div>
          </div>
        </section>

        {/* 7. CONTACTS */}
        <section
          id="contacts"
          className="section section-stone"
          aria-labelledby="contacts-heading"
        >
          <div className="container">
            <span className="eyebrow">{dict.contacts.eyebrow}</span>
            <h2 id="contacts-heading" className="section-title">
              {dict.contacts.title}
            </h2>
            <p className="section-subtitle">{dict.contacts.subtitle}</p>

            <div className="contacts-grid">
              <div className="contact-cards">
                <div className="contact-card reveal">
                  <div>
                    <div className="contact-card-label">
                      {dict.contacts.phoneLabel}
                    </div>
                    <a
                      href={CONTACT.phoneHref}
                      className="contact-card-value contact-card-link"
                    >
                      {CONTACT.phoneDisplay}
                    </a>
                  </div>
                  <a
                    href={CONTACT.phoneHref}
                    className="btn btn-primary btn-sm"
                  >
                    <PhoneIcon size={15} />
                    {dict.mobileBar.call}
                  </a>
                </div>

                <div className="contact-card reveal">
                  <div>
                    <div className="contact-card-label">
                      {dict.contacts.emailLabel}
                    </div>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="contact-card-value contact-card-link"
                    >
                      {CONTACT.email}
                    </a>
                  </div>
                  <CopyEmailButton
                    label={dict.contacts.copyEmail}
                    copiedLabel={dict.contacts.copied}
                  />
                </div>

                <div className="contact-card reveal">
                  <div>
                    <div className="contact-card-label">
                      {dict.contacts.hoursLabel}
                    </div>
                    <div className="contact-card-value">
                      {dict.contacts.hoursValue}
                    </div>
                  </div>
                </div>

                <div className="contact-card reveal">
                  <div>
                    <div className="contact-card-label">
                      {dict.contacts.addressLabel}
                    </div>
                    <div className="contact-card-value">
                      {dict.contacts.addressValue}
                    </div>
                  </div>
                </div>
              </div>

              <div className="map-card reveal">
                <iframe
                  title={dict.contacts.mapTitle}
                  src={CONTACT.osmEmbedUrl}
                  className="map-frame"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="map-bar">
                  <span className="map-coords">
                    43.8307° N, 25.9370° E
                  </span>
                  <div className="map-links">
                    <a
                      href={CONTACT.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {dict.contacts.openGoogleMaps} ↗
                    </a>
                    <a
                      href={CONTACT.osmLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {dict.contacts.openOsm} ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo-plate">
                <img src="/stem-logo.svg" alt="STEM" width={104} height={24} />
              </div>
              <p className="footer-tagline">{dict.footer.tagline}</p>
            </div>

            <div>
              <h3 className="footer-heading">{dict.footer.navHeading}</h3>
              <ul className="footer-list">
                <li>
                  <a href="#services">{dict.nav.services}</a>
                </li>
                <li>
                  <a href="#about">{dict.nav.about}</a>
                </li>
                <li>
                  <a href="#workshop">{dict.nav.workshop}</a>
                </li>
                <li>
                  <a href="#order">{dict.nav.order}</a>
                </li>
                <li>
                  <a href="#quote">{dict.nav.quote}</a>
                </li>
                <li>
                  <a href="#contacts">{dict.nav.contacts}</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">{dict.footer.contactsHeading}</h3>
              <ul className="footer-list">
                <li>
                  <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </li>
                <li>{dict.contacts.hoursValue}</li>
                <li>{dict.contacts.addressValue}</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {dict.footer.copyright}</span>
            <Link
              href={dict.otherLocaleHref}
              style={{ color: "rgba(255,255,255,0.82)", fontWeight: 600 }}
            >
              {dict.locale === "bg" ? "English version →" : "Българска версия →"}
            </Link>
          </div>
        </div>
      </footer>

      {/* Mobile sticky quick-action bar (appears after hero) */}
      <MobileStickyBar
        callLabel={dict.mobileBar.call}
        quoteLabel={dict.mobileBar.quote}
      />
    </>
  );
}
