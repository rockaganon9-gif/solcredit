import { useEffect, useMemo, useState } from "react";
import { languages, testimonialQuotes, translations } from "./locales.js";

const annualRate = 0.02;

const offersImages = ["/assets/hero-family.jpg", "/assets/loan-auto.jpg", "/assets/loan-home.jpg", "/assets/loan-renovation.jpg", "/assets/loan-business.jpg"];

const testimonials = [
  { country: "Ελλάδα", name: "Ελένη — Αθήνα", image: "/assets/testimonial-camille.jpg", quote: 0 },
  { country: "România", name: "Ana — București", image: "/assets/testimonial-ana.jpg", quote: 1 },
  { country: "Deutschland", name: "Lena — Berlin", image: "/assets/testimonial-lena.jpg", quote: 2 },
  { country: "Slovensko", name: "Zuzana — Košice", image: "/assets/testimonial-zuzana.jpg", quote: 3 },
  { country: "España", name: "Lucía — Madrid", image: "/assets/testimonial-lucia.jpg", quote: 4 },
  { country: "Italia", name: "Giulia — Roma", image: "/assets/testimonial-giulia.jpg", quote: 5 },
  { country: "България", name: "Мария — София", image: "/assets/testimonial-maria.jpg", quote: 6 },
  { country: "United Kingdom", name: "Olivia — London", image: "/assets/testimonial-olivia.jpg", quote: 7 }
];

function currency(value, locale) {
  return new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(value);
}

function getSavedLanguage() {
  const savedLanguage = window.localStorage.getItem("solcredit-language");
  return languages.some((option) => option.code === savedLanguage) ? savedLanguage : "fr";
}

function Header({ onOpenAuth, language, onLanguageChange, t }) {
  const [navOpen, setNavOpen] = useState(false);
  const links = [
    { label: t.navOffers, href: "#offres" },
    { label: t.navLogin, action: () => openAuth("login") },
    { label: t.navRegister, action: () => openAuth("register") },
    { label: t.navContact, href: "#contact" },
    { label: t.navSimulate, href: "#simulateur", cta: true }
  ];

  function openAuth(mode) {
    setNavOpen(false);
    onOpenAuth(mode);
  }

  function renderLinks(className) {
    return (
      <ul className={className}>
        {links.map((link) => (
          <li className={`nav-item${link.cta ? " ms-lg-2" : ""}`} key={link.label}>
            {link.action ? (
              <button className="nav-link border-0 bg-transparent" type="button" onClick={link.action}>{link.label}</button>
            ) : (
              <a className={link.cta ? "btn btn-simulate" : "nav-link"} href={link.href} onClick={() => setNavOpen(false)}>
                {link.label}{link.cta && <> <i className="bi bi-arrow-up-right"></i></>}
              </a>
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg container-fluid px-0" aria-label={t.navOffers}>
        <a className="navbar-brand m-0" href="#accueil" aria-label="SOLCREDIT">
          <img src="/WhatsApp%20Image%202026-12-15%20at%2011.46.21.jpeg" alt="SOLCREDIT" />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mobileNavigationMenu"
          aria-expanded={navOpen}
          aria-label={navOpen ? t.closeMenu : t.openMenu}
          onClick={() => setNavOpen((open) => !open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="header-nav-links">
          {renderLinks("navbar-nav align-items-lg-center gap-lg-3")}
          <label className="visually-hidden" htmlFor="site-language">{t.languageLabel}</label>
          <select id="site-language" className="form-select form-select-sm language-select" aria-label={t.languageLabel} value={language} onChange={(event) => onLanguageChange(event.target.value)}>
            {languages.map((option) => <option value={option.code} key={option.code}>{option.label}</option>)}
          </select>
        </div>
        <div className={`mobile-nav-menu${navOpen ? " is-open" : ""}`} id="mobileNavigationMenu" aria-hidden={!navOpen}>
          {renderLinks("navbar-nav")}
          <label className="visually-hidden" htmlFor="mobile-site-language">{t.languageLabel}</label>
          <select id="mobile-site-language" className="form-select form-select-sm language-select" aria-label={t.languageLabel} value={language} onChange={(event) => onLanguageChange(event.target.value)}>
            {languages.map((option) => <option value={option.code} key={option.code}>{option.label}</option>)}
          </select>
        </div>
      </nav>
    </header>
  );
}

function App() {
  const [amount, setAmount] = useState(50000);
  const [duration, setDuration] = useState(5);
  const [authMode, setAuthMode] = useState(null);
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState("");
  const [language, setLanguage] = useState(getSavedLanguage);
  const t = translations[language];
  const locale = languages.find((option) => option.code === language).locale;

  const estimate = useMemo(() => {
    const months = duration * 12;
    const monthlyRate = annualRate / 12;
    const monthly = amount * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
    return { monthly, total: monthly * months };
  }, [amount, duration]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = `SOLCREDIT — ${t.navSimulate}`;
    document.querySelector('meta[name="description"]').content = t.heroIntro;
    window.localStorage.setItem("solcredit-language", language);
  }, [language, locale, t.navSimulate]);

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => data && setUser(data.user))
      .catch(() => {});
  }, []);

  async function handleAuth(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const endpoint = authMode === "register" ? "/api/auth/register" : "/api/auth/login";
    setNotice("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || t.authError);
      setUser(data.user);
      setAuthMode(null);
    } catch (error) {
      setNotice(error.message || t.authError);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    setUser(null);
  }

  function renderTestimonialSet(isDuplicate = false) {
    return (
      <div className="testimonial-set" role="list" aria-hidden={isDuplicate}>
        {testimonials.map((testimonial) => (
          <article className="testimonial-item" role="listitem" key={`${testimonial.name}-${isDuplicate ? "copy" : "original"}`} lang={locale}>
            <blockquote className="testimonial-card h-100">
              <div className="testimonial-stars" aria-hidden="true">★★★★★</div>
              <p>“{testimonialQuotes[language][testimonial.quote]}”</p>
              <footer>
                <img src={testimonial.image} alt="" loading="lazy" />
                <span>{testimonial.name} · {testimonial.country}</span>
              </footer>
            </blockquote>
          </article>
        ))}
      </div>
    );
  }

  return (
    <>
      <Header onOpenAuth={setAuthMode} language={language} onLanguageChange={setLanguage} t={t} />
      {user && (
        <div className="container py-2 d-flex justify-content-end align-items-center gap-3 small">
          <span>{t.hello}, <strong>{user.name}</strong></span>
          <button className="btn btn-sm btn-outline-secondary" type="button" onClick={logout}>{t.logout}</button>
        </div>
      )}
      <main>
        <section className="hero-section" id="accueil">
          <div className="container">
            <div className="row align-items-center min-vh-hero">
              <div className="col-lg-7 hero-copy">
                <p className="eyebrow"><span></span> {t.heroEyebrow}</p>
                <h1>{t.heroTitle}<br /><em>{t.heroHighlight}</em></h1>
                <p className="hero-intro">{t.heroIntro}</p>
                <a className="btn btn-mint" href="#simulateur">{t.heroCta} <i className="bi bi-arrow-down"></i></a>
                <p className="hero-assurance"><i className="bi bi-check-circle-fill"></i> {t.heroTrust}</p>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <figure className="hero-photo">
                  <img src="/assets/hero-family.jpg" alt={t.heroCaption} />
                  <figcaption>{t.heroCaption}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="section offers-section" id="offres">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow text-primary">{t.offersEyebrow}</p>
              <h2>{t.offersTitle}</h2>
              <p>{t.offersIntro}</p>
            </div>
            <div className="row g-4">
              {t.offers.map((offer, index) => (
                <article className="col-md-6 col-xl-4" key={offer[1]}>
                  <div className="offer-card h-100">
                    <img src={offersImages[index]} alt="" />
                    <div className="offer-card-copy">
                      <span>{offer[0]}</span>
                      <h3>{offer[1]}</h3>
                      <p>{offer[2]}</p>
                      <a href="#simulateur">{t.discover} <i className="bi bi-arrow-right"></i></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section testimonial-section" id="temoignages">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow text-primary">{t.testimonialsEyebrow}</p>
              <h2>{t.testimonialsTitle}</h2>
              <p>{t.testimonialsDisclosure}</p>
            </div>
            <div className="testimonial-marquee" role="region" aria-label={t.testimonialsTitle}>
              <div className="testimonial-track" aria-live="off">
                {renderTestimonialSet()}
                {renderTestimonialSet(true)}
              </div>
            </div>
            <p className="testimonial-credit">{t.photoCredit} <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash</a>.</p>
          </div>
        </section>

        <section className="section simulator-section" id="simulateur">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow text-primary">{t.simEyebrow}</p>
              <h2>{t.simTitle}<br /><em>{t.simHighlight}</em></h2>
              <p>{t.simIntro}</p>
            </div>
            <div className="simulator-card">
              <div className="simulator-controls">
                <label htmlFor="amount">{t.amountLabel} <strong>{currency(amount, locale)}</strong></label>
                <input id="amount" type="range" min="2000" max="550000" step="1000" value={amount} onChange={(event) => setAmount(Number(event.target.value))} />
                <div className="range-ends"><span>{t.amountMin}</span><span>{t.amountMax}</span></div>
                <label htmlFor="duration" className="duration-label">{t.durationLabel} <strong>{duration} {duration === 1 ? t.year : t.years}</strong></label>
                <input id="duration" type="range" min="1" max="10" step="1" value={duration} onChange={(event) => setDuration(Number(event.target.value))} />
                <div className="range-ends"><span>{t.durationMin}</span><span>{t.durationMax}</span></div>
                <p className="simulator-note">{t.simNote}</p>
              </div>
              <div className="monthly-result">
                <span>{t.resultLabel}</span>
                <strong>{currency(estimate.monthly, locale)}</strong>
                <small>{t.during} {duration} {duration === 1 ? t.year : t.years}</small>
                <hr />
                <span>{t.totalLabel}</span>
                <strong className="total">{currency(estimate.total, locale)}</strong>
                <button className="btn btn-navy" type="button" onClick={() => setAuthMode(user ? "account" : "register")}>{t.clientCta} <i className="bi bi-arrow-right"></i></button>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container d-lg-flex align-items-center justify-content-between gap-5">
            <div>
              <p className="eyebrow text-primary">{t.contactEyebrow}</p>
              <h2>{t.contactTitle}<br /><em>{t.contactHighlight}</em></h2>
              <p>{t.contactIntro}</p>
            </div>
            <div className="contact-options">
              <a className="btn btn-outline-navy" href="mailto:solcreditt@gmail.com">{t.email} — solcreditt@gmail.com <i className="bi bi-arrow-up-right"></i></a>
              <a className="btn btn-navy" href="https://wa.me/421917090209" target="_blank" rel="noreferrer">{t.whatsapp} — +421 917 090 209 <i className="bi bi-arrow-up-right"></i></a>
              <a className="btn btn-outline-navy" href="https://wa.me/40721575954" target="_blank" rel="noreferrer">{t.whatsapp} — +40 721 575 954 <i className="bi bi-arrow-up-right"></i></a>
              <a className="btn btn-outline-navy" href="https://wa.me/306977064651" target="_blank" rel="noreferrer">{t.whatsapp} — +30 697 706 4651 <i className="bi bi-arrow-up-right"></i></a>
              <a className="btn btn-outline-navy" href="viber://chat?number=%2B359877857234">{t.viber} — +359 877 857 234 <i className="bi bi-arrow-up-right"></i></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container d-flex justify-content-between align-items-center">
          <img src="/WhatsApp%20Image%202026-12-15%20at%2011.46.21.jpeg" alt="SOLCREDIT" />
          <a href="#accueil">{t.backToTop} <i className="bi bi-arrow-up"></i></a>
        </div>
      </footer>

      {authMode && (
        <div className="auth-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setAuthMode(null)}>
          <div className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
            <button className="auth-close" type="button" onClick={() => setAuthMode(null)} aria-label={t.close}><i className="bi bi-x-lg"></i></button>
            {authMode === "account" ? (
              <div><p className="eyebrow text-primary">{t.accountTitle}</p><h2 id="auth-title">{t.hello}, {user?.name}</h2><p>{t.accountNotice}</p></div>
            ) : (
              <>
                <p className="eyebrow text-primary">{authMode === "register" ? t.registerTitle : t.accountTitle}</p>
                <h2 id="auth-title">{authMode === "register" ? t.registerTitle : t.loginTitle}</h2>
                {notice && <div className="alert alert-danger py-2">{notice}</div>}
                <form onSubmit={handleAuth}>
                  {authMode === "register" && <label className="form-label">{t.name}<input className="form-control" name="name" required /></label>}
                  <label className="form-label">{t.emailLabel}<input className="form-control" name="email" type="email" required /></label>
                  <label className="form-label">{t.password}<input className="form-control" name="password" type="password" minLength="8" required /></label>
                  <button className="btn btn-navy w-100" type="submit">{authMode === "register" ? t.registerSubmit : t.loginSubmit}</button>
                </form>
                <button className="auth-switch" type="button" onClick={() => { setNotice(""); setAuthMode(authMode === "register" ? "login" : "register"); }}>
                  {authMode === "register" ? t.haveAccount : t.needAccount}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default App;
