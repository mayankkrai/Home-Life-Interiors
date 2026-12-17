import { useEffect, useState } from "react";
import Estimator from "./components/Estimator";
import Gallery, { Ideas, collection } from "./components/Gallery";
import ConsultationForm from "./components/ConsultationForm";
import FloatingContacts from "./components/FloatingContacts";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { processSteps, services, siteConfig } from "./siteData";


const testimonials = [
  {
    name: "Aarav Sharma",
    text: "The entire experience felt premium from the first consultation to final handover. The design was elegant, practical, and exactly what we wanted.",
  },
  {
    name: "Neha Gupta",
    text: "They transformed our apartment into a warm, modern home. Communication was smooth, timelines were clear, and the finish quality was excellent.",
  },
  {
    name: "Ritika Mehra",
    text: "What stood out most was their attention to detail. Every corner felt thoughtfully designed and professionally executed.",
  },
];

function Hero() {
  const slides = [collection[4], collection[1], collection[2]];
  const [slide, setSlide] = useState(0);
  const item = slides[slide];
  return (
    <section className="atelier">
      <div className="hero-copy">
        <p className="kicker">Interior design studio &nbsp; / &nbsp; Delhi NCR</p>
        <h1>Full-home interiors <em>for everyday living.</em></h1>
        <p>From your first floor plan to the final fitting, one team designs and builds your home in Noida and Delhi NCR.</p>
        <div className="hero-actions">
          <a href="#estimate" className="btn btn-gold">Estimate my budget &nbsp; ↘</a>
          <a href="#ideas" className="under">Browse room ideas</a>
        </div>
      </div>
      <div className="hero-photo">
        <img src={item.image} alt={item.alt} fetchPriority="high" />
        <div className="slide-tools">
          <button aria-label="Previous room" onClick={() => setSlide((slide + 2) % 3)}>←</button>
          <span aria-live="polite">0{slide+1} &nbsp; / &nbsp; {item.type}</span>
          <button aria-label="Next room" onClick={() => setSlide((slide + 1) % 3)}>→</button>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [plan, setPlan] = useState({ revision: 0 });
  function choose(room,design) {
    setPlan(old => ({ room, design, revision: old.revision + 1 }));
    document.getElementById("estimate")?.scrollIntoView();
  }
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const room = params.get("room");
    const design = params.get("design");
    if (["living","kitchen","bed"].includes(room)) {
      choose(room, /^[0-8]$/.test(design || "") ? Number(design) : undefined);
    }
  }, []);
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />

      <main id="main-content">
        <Hero />

        <section id="projects" className="section folio">
          <div className="container">
            <p className="kicker">Selected work &nbsp; / &nbsp; Delhi NCR</p>
            <div className="section-head">
              <h2>Inside our projects</h2>
              <a className="under" href="/projects/">View portfolio ↗</a>
            </div>
            <Gallery />
          </div>
        </section>

        <Ideas onChoose={choose} />
        <Estimator initial={plan} />

        <section id="about" className="section section-alt">
          <div className="container about-grid">
            <div>
              <p className="eyebrow">Why Choose Us</p>
              <h2 className="section-title">
                One team from design to handover
              </h2>
              <a href="/about/" className="text-link section-link">
                Learn about our approach
              </a>
            </div>

            <div className="feature-grid">
              {[
                "Turnkey design and execution",
                "Transparent pricing and timelines",
                "Premium materials and detailing",
                "Personalized 3D design consultation",
              ].map((item) => (
                <div key={item} className="feature-card">
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section services-style-section">
          <div className="container">
            <div className="services-style-head">
              <div>
                <p className="eyebrow">What we do</p>
                <h2 className="section-title">Residential interior services</h2>
              </div>
              <a href="/services/" className="text-link">
                Explore all services
              </a>
            </div>

            <div className="services-style-grid">
              {services.filter(({ icon }) => ["02", "03", "04", "07", "11", "12"].includes(icon)).map((service) => (
                <article key={service.title} className="service-style-card">
                  <div className="service-style-icon-wrap" aria-hidden="true">
                    <span className="service-style-dot" />
                    <span className="service-style-icon">{service.icon}</span>
                  </div>
                  <div>
                    <h3 className="service-style-title">{service.title}</h3>
                    <p className="service-style-description">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="section">
          <div className="container">
            <div className="process-head">
              <p className="eyebrow">Our Process</p>
              <h2 className="section-title">
                How your project takes shape
              </h2>
            </div>

            <div className="process-grid">
              {processSteps.map((step, index) => (
                <div key={step} className="process-card">
                  <p className="step-number">0{index + 1}</p>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" aria-labelledby="reviews-title">
          <div className="container">
            <div className="process-head">
              <p className="eyebrow">Testimonials</p>
              <h2 id="reviews-title" className="section-title">
                What clients say about working with us
              </h2>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((item) => (
                <blockquote key={item.name} className="testimonial-card">
                  <p className="testimonial-text">“{item.text}”</p>
                  <footer className="testimonial-footer">
                    <cite>{item.name}</cite>
                    <p className="verified">Client feedback</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow bright">Free consultation</p>
              <h2 className="section-title">
                Tell us about your home
              </h2>
              <p className="contact-copy">
                Serving {siteConfig.serviceAreas.join(", ")} with residential
                interior design and turnkey solutions.
              </p>
              <p className="contact-copy">
                Prefer to speak directly? Call us at{" "}
                <a className="inline-link" href={`tel:${siteConfig.phoneE164}`}>
                  {siteConfig.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <ConsultationForm />
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingContacts />
    </div>
  );
}
