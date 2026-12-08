import BrandMark from "@/components/BrandMark";
import PhotoSlot from "@/components/PhotoSlot";
import SectionLabel from "@/components/SectionLabel";

const services = [
  {
    number: "01",
    title: "Website design",
    copy: "Clear, considered interfaces that make your brand feel distinctive and easy to trust.",
  },
  {
    number: "02",
    title: "Web development",
    copy: "Responsive, fast-loading websites built with a flexible and maintainable foundation.",
  },
  {
    number: "03",
    title: "AI-assisted experiences",
    copy: "Thoughtful use of modern tools to make digital experiences more useful and efficient.",
  },
];

const process = [
  ["Discover", "We learn about your business, audience, goals, and what success should look like."],
  ["Shape", "We turn the brief into a clear structure, visual direction, and purposeful user journey."],
  ["Build", "We develop the experience responsively, checking the details across screen sizes."],
  ["Refine", "We review, polish, and prepare your website for a confident launch."],
];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <nav aria-label="Main navigation" className="desktop-nav">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#work">Selected work</a>
            <a href="#process">Process</a>
          </nav>
          <a className="header-cta" href="mailto:aryakabira017@gmail.com?subject=Website%20project%20inquiry">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow-row">
            <span className="eyebrow-pill">INDEPENDENT DIGITAL STUDIO</span>
            <span className="eyebrow-pill">DESIGN · DEVELOPMENT · AI</span>
          </div>
          <p className="hero-kicker">Thoughtful digital, made personal.</p>
          <h1>Make your next<br />website <em>matter.</em></h1>
          <p className="hero-description">
            We create modern, purposeful websites that help ambitious people and
            businesses show up with clarity, confidence, and character.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:aryakabira017@gmail.com?subject=Let%27s%20build%20something">
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#work">Explore selected work <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <div className="hero-art" aria-label="Website preview displayed on desktop and mobile devices">
          <div className="hero-blue-orb" />
          <div className="hero-backdrop" />
          <div className="laptop-mockup">
            <div className="laptop-screen">
              <PhotoSlot
                src="/images/hero-project.svg"
                alt="A sample web design project preview"
                className="hero-screen-image"
                contain
              />
            </div>
            <div className="laptop-base" />
          </div>
          <div className="phone-mockup">
            <div className="phone-speaker" />
            <PhotoSlot src="/images/mobile-project.svg" alt="A responsive mobile website preview" className="phone-screen-image" contain />
          </div>
          <div className="hero-art-note"><span /> DESIGNED FOR EVERY SCREEN</div>
        </div>
      </section>

      <section id="about" className="intro-section section-shell">
        <SectionLabel number="01">THE STUDIO</SectionLabel>
        <div className="intro-content">
          <div className="intro-heading-row">
            <p className="micro-label">A LITTLE INTRODUCTION</p>
            <h2>Good design should look beautiful.<br /><span>It should work beautifully, too.</span></h2>
          </div>
          <p className="intro-copy">
            Arya AI Web Studio is an independent creative practice focused on
            thoughtful web design and development. We bring strategy, clean
            aesthetics, and practical technology together to create digital
            experiences that feel effortless to use and memorable to explore.
          </p>
          <p className="intro-copy intro-copy-secondary">
            From the first idea to the final responsive details, every decision
            is made with your brand, your audience, and your business goals in mind.
          </p>
        </div>
      </section>

      <div className="blue-rule section-shell" />

      <section className="approach-section section-shell">
        <SectionLabel number="02">WHAT WE BRING</SectionLabel>
        <div className="approach-content">
          <div className="stack-lockup">
            <span className="stack-word">Next.js</span>
            <span className="stack-plus">+</span>
            <span className="stack-word stack-word-tailwind">Tailwind<span>CSS</span></span>
          </div>
          <div className="approach-line" />
          <h2>Thoughtful strategy<br />meets purposeful design.</h2>
          <p>Clear structure · Responsive by design · Thoughtful interactions · Built to grow</p>
        </div>
      </section>

      <div className="blue-rule section-shell" />

      <section id="services" className="services-section section-shell">
        <SectionLabel number="03">OUR CAPABILITIES</SectionLabel>
        <div className="services-content">
          <div className="services-intro">
            <p className="micro-label">FROM FIRST IDEA TO LAUNCH</p>
            <h2>Everything your<br />website needs to<br /><em>move forward.</em></h2>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-item" key={service.number}>
                <span className="service-number">{service.number}</span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                </div>
                <span className="service-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="work-section">
        <div className="work-inner section-shell">
          <SectionLabel number="04">SELECTED WORK</SectionLabel>
          <div className="work-heading">
            <div>
              <p className="micro-label">A FEW THINGS WE LOVE MAKING</p>
              <h2>Ideas made<br /><em>visible.</em></h2>
            </div>
            <p className="work-heading-copy">
              A collection of visual explorations and web experiences. Each
              project is an opportunity to make something useful, distinctive,
              and considered from every angle.
            </p>
          </div>

          <div className="featured-project">
            <div className="project-meta">
              <span>FEATURED CONCEPT</span><span>WEB DESIGN · DEVELOPMENT</span>
            </div>
            <PhotoSlot
              src="/images/project-editorial.svg"
              alt="Editorial website concept shown as a desktop web page"
              className="featured-image"
              label="01 / Editorial web experience"
              contain
            />
            <div className="project-caption">
              <div><h3>Editorial presence</h3><p>A refined digital home for a visual-first brand.</p></div>
              <span>2026</span>
            </div>
          </div>

          <div className="project-grid">
            <article className="project-card project-card-large">
              <PhotoSlot src="/images/project-dashboard.svg" alt="Dashboard interface concept" className="project-image" label="02 / Product interface" contain />
              <div className="project-caption"><div><h3>Product clarity</h3><p>A calm, structured dashboard concept.</p></div><span>UI DESIGN</span></div>
            </article>
            <article className="project-card project-card-small">
              <PhotoSlot src="/images/project-brand.svg" alt="Brand and website visual concept" className="project-image" label="03 / Brand direction" contain />
              <div className="project-caption"><div><h3>Brand expression</h3><p>A cohesive visual language across screens.</p></div><span>ART DIRECTION</span></div>
            </article>
          </div>

          <div className="responsive-showcase">
            <div className="responsive-copy">
              <p className="micro-label">MADE TO MOVE WITH YOU</p>
              <h3>One clear experience.<br /><em>Every screen.</em></h3>
              <p>From desktop to mobile, the experience stays intuitive, consistent, and easy to navigate.</p>
            </div>
            <div className="responsive-devices">
              <PhotoSlot src="/images/mobile-project.svg" alt="Mobile responsive interface" className="responsive-phone" contain />
              <PhotoSlot src="/images/tablet-project.svg" alt="Tablet responsive interface" className="responsive-tablet" contain />
            </div>
          </div>
          <p className="concept-note">PERSONAL CONCEPT PROJECTS · VISUALS CAN BE REPLACED WITH YOUR OWN WORK</p>
        </div>
      </section>

      <section id="process" className="process-section section-shell">
        <SectionLabel number="05">HOW WE WORK</SectionLabel>
        <div className="process-content">
          <div className="process-heading">
            <p className="micro-label">A SIMPLE, COLLABORATIVE FLOW</p>
            <h2>Good work comes<br />from <em>good process.</em></h2>
          </div>
          <div className="process-list">
            {process.map(([title, copy], index) => (
              <article className="process-item" key={title}>
                <span>0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-note section-shell">
        <div className="studio-note-rule" />
        <BrandMark />
        <p className="studio-note-kicker">GOOD IDEAS DESERVE A GREAT DIGITAL HOME.</p>
        <h2>Let&apos;s make<br /><em>something meaningful.</em></h2>
        <a className="button button-primary" href="mailto:aryakabira017@gmail.com?subject=Let%27s%20work%20together">
          Tell us about your project <span aria-hidden="true">↗</span>
        </a>
        <div className="social-links">
          <a href="mailto:aryakabira017@gmail.com" aria-label="Email">E</a>
          <a href="#work" aria-label="Selected work">W</a>
          <a href="#top" aria-label="Back to top">↑</a>
        </div>
      </section>

      <section className="contact-band">
        <div className="contact-band-inner section-shell">
          <div className="contact-band-symbol">A<span />.</div>
          <div><p>HAVE A PROJECT IN MIND?</p><h2>Let&apos;s build something<br />worth remembering.</h2></div>
          <a href="mailto:aryakabira017@gmail.com?subject=New%20project%20inquiry" className="round-arrow" aria-label="Send a project inquiry">↗</a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main section-shell">
          <div className="footer-brand"><BrandMark light /><p>Independent by nature.<br />Thoughtful by design.</p></div>
          <div className="footer-column"><h3>EXPLORE</h3><a href="#about">About</a><a href="#services">Services</a><a href="#work">Selected work</a><a href="#process">Our process</a></div>
          <div className="footer-column"><h3>GET IN TOUCH</h3><a href="mailto:aryakabira017@gmail.com">Email the studio</a><a href="#top">Back to top ↑</a></div>
          <div className="footer-column footer-location"><h3>BASED IN</h3><p>Bandung, Indonesia<br />Working worldwide</p><span>AVAILABLE FOR SELECT PROJECTS</span></div>
        </div>
        <div className="footer-bottom section-shell"><span>© 2026 ARYA AI WEB STUDIO</span><span>DESIGNED WITH INTENTION.</span><span>ALL RIGHTS RESERVED.</span></div>
      </footer>
    </main>
  );
}
