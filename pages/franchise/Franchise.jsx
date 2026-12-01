import React, { useState } from "react";
import logo from "../../src/images/ParcelX_Logo.svg";
import "./Franchise.css";
import dashboardImage from "./assets/franchise-dashboard.svg";
import partnerImage from "./assets/franchise-partner.svg";
import networkImage from "./assets/franchise-network.svg";
import operationsImage from "./assets/franchise-operations.svg";

const faqs = [
  ["What is a ParcelX Franchise?", "A ParcelX Franchise lets you run a shipping business under your own brand. You build your customer network and add shipment orders through your dashboard, while ParcelX manages the shipping operations."],
  ["Will I get my own branded platform?", "Yes. The franchise model includes a white-labelled platform configured around your business identity, subject to the agreed onboarding and branding scope."],
  ["Do I need my own courier network or vehicles?", "No. ParcelX provides access to its logistics infrastructure and coordinates the shipping operations covered under your franchise agreement."],
  ["What will I be responsible for?", "Your focus is on building relationships with local businesses, onboarding customers and adding their shipment orders through the platform."],
  ["Who manages pickups and deliveries?", "ParcelX coordinates courier allocation, pickup operations, shipment tracking and delivery workflows."],
  ["How does the partner earning model work?", "Commercial terms, partner margins and any applicable fees are shared during the franchise discussion and depend on the agreed partner model."]
];

function Franchise() {
  const [activeFaq, setActiveFaq] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const closeMenu = () => setMobileOpen(false);
  const submitForm = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="franchise-page">
      <header className="fr-header">
        <a className="fr-brand" href="#top" aria-label="ParcelX home"><img src={logo} alt="ParcelX" /></a>
        <button className="fr-menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
          <span></span><span></span>
        </button>
        <nav className={mobileOpen ? "fr-nav is-open" : "fr-nav"} aria-label="Main navigation">
          <a href="#model" onClick={closeMenu}>The Model</a>
          <a href="#platform" onClick={closeMenu}>Platform</a>
          <a href="#operations" onClick={closeMenu}>Operations</a>
          <a href="#faqs" onClick={closeMenu}>FAQs</a>
        </nav>
        <div className="fr-header-actions">
          <a className="fr-login" href="https://seller.parcelx.in/login">Log in</a>
          <a className="fr-button fr-button-small" href="#apply">Become a Partner <span>↗</span></a>
        </div>
      </header>

      <section className="fr-hero" id="top">
        <div className="fr-hero-copy">
          <p className="fr-kicker"><span></span> THE PARCELX FRANCHISE PROGRAM</p>
          <h1>Your brand.<br /><em>Our logistics.</em><br />One business built to grow.</h1>
          <p className="fr-hero-description">Start your own branded shipping business with a ready-to-use platform. Build customer relationships and add orders through your dashboard while ParcelX takes care of the shipping operations.</p>
          <div className="fr-hero-actions">
            <a className="fr-button" href="#apply">Become a Franchise Partner <span>↗</span></a>
            <a className="fr-text-link" href="#how-it-works">See how it works <span>↓</span></a>
          </div>
          <div className="fr-hero-proof">
            <span className="fr-proof-line"></span>
            <p><strong>Built for business builders.</strong><br />Powered by ParcelX logistics infrastructure.</p>
          </div>
        </div>
        <div className="fr-hero-art">
          <div className="fr-hero-art-glow"></div>
          <img src={dashboardImage} alt="White-label ParcelX franchise dashboard showing orders, shipment status and performance overview" />
          <div className="fr-floating-note fr-note-one"><span className="fr-note-dot"></span><div><strong>Order added</strong><small>Ready for operations</small></div></div>
          <div className="fr-floating-note fr-note-two"><span className="fr-note-symbol">PX</span><div><strong>ParcelX operations</strong><small>Pickup to delivery</small></div></div>
        </div>
      </section>

      <section className="fr-intro" id="model">
        <div className="fr-intro-heading">
          <p className="fr-kicker">A DIFFERENT WAY TO BUILD IN LOGISTICS</p>
          <h2>You grow the network.<br /><span>We move the parcels.</span></h2>
        </div>
        <div className="fr-intro-copy">
          <p>Running a shipping business shouldn't mean building a courier network from scratch. ParcelX gives you the platform and operational backbone to serve businesses under your own brand.</p>
          <a className="fr-inline-link" href="#how-it-works">Understand the model <span>↗</span></a>
        </div>
      </section>

      <section className="fr-image-story">
        <img src={partnerImage} alt="Illustration of a franchise business owner managing orders while ParcelX handles parcel logistics" />
        <div className="fr-image-caption"><span>YOUR BUSINESS, BACKED BY PARCELX</span><p>One partner platform. A complete shipping operation behind it.</p></div>
      </section>

      <section className="fr-split-model">
        <article className="fr-model-side fr-model-partner">
          <p className="fr-kicker">YOUR SIDE</p>
          <h3>Build the business.<br />Own the relationship.</h3>
          <ul>
            <li>Find and onboard local sellers</li>
            <li>Build long-term customer relationships</li>
            <li>Add shipment orders to your dashboard</li>
            <li>Grow your branded shipping business</li>
          </ul>
        </article>
        <article className="fr-model-side fr-model-parcelx">
          <p className="fr-kicker">THE PARCELX SIDE</p>
          <h3>We take care<br />of the shipping.</h3>
          <ul>
            <li>Courier allocation and booking</li>
            <li>Pickup coordination</li>
            <li>Shipment tracking and updates</li>
            <li>Delivery and exception workflows</li>
          </ul>
        </article>
      </section>

      <section className="fr-platform" id="platform">
        <div className="fr-section-heading">
          <p className="fr-kicker">YOUR BUSINESS, ONE WORKSPACE</p>
          <h2>A branded platform<br /><span>that keeps it simple.</span></h2>
          <p>Everything your team needs to add orders and follow shipments, brought together in one clear dashboard.</p>
        </div>
        <div className="fr-platform-visual"><img src={dashboardImage} alt="Franchise partner dashboard with shipment overview, order table and shipping analytics" /></div>
        <div className="fr-platform-points">
          <article><span>01</span><div><h3>Your brand identity</h3><p>A white-labelled experience aligned with your business.</p></div></article>
          <article><span>02</span><div><h3>Simple order entry</h3><p>Add shipment details and create bookings from one place.</p></div></article>
          <article><span>03</span><div><h3>Shipment visibility</h3><p>Follow order progress and access shipment updates.</p></div></article>
          <article><span>04</span><div><h3>Business overview</h3><p>Review order activity and shipment performance.</p></div></article>
        </div>
      </section>

      <section className="fr-operations" id="operations">
        <div className="fr-operations-copy">
          <p className="fr-kicker">THE WORK BEHIND EVERY ORDER</p>
          <h2>Shipping operations.<br /><span>Handled by ParcelX.</span></h2>
          <p>Once an order is added, ParcelX coordinates the shipping workflow through its logistics infrastructure. You stay focused on customers while our operations team manages the movement of shipments.</p>
          <a className="fr-button" href="#apply">Talk to our franchise team <span>↗</span></a>
        </div>
        <div className="fr-operations-art"><img src={operationsImage} alt="ParcelX logistics operations illustration with parcels, courier movement and delivery truck" /></div>
      </section>

      <section className="fr-how" id="how-it-works">
        <div className="fr-how-heading">
          <p className="fr-kicker">STRAIGHTFORWARD FROM DAY ONE</p>
          <h2>Three steps to get<br /><span>your business moving.</span></h2>
        </div>
        <div className="fr-how-grid">
          <article><span className="fr-step-number">01</span><div className="fr-step-image fr-step-image-one"><img src={networkImage} alt="Local business and seller network illustration" /></div><h3>Build your network</h3><p>Connect with local sellers, ecommerce brands and businesses that need shipping.</p></article>
          <article><span className="fr-step-number">02</span><div className="fr-step-image fr-step-image-two"><img src={dashboardImage} alt="Franchise dashboard used to add shipment orders" /></div><h3>Add orders to your dashboard</h3><p>Enter shipment details through your own branded platform.</p></article>
          <article><span className="fr-step-number">03</span><div className="fr-step-image fr-step-image-three"><img src={operationsImage} alt="ParcelX coordinating parcel pickup and delivery operations" /></div><h3>ParcelX handles shipping</h3><p>We coordinate the logistics workflow while you look after your customers.</p></article>
        </div>
      </section>

      <section className="fr-apply" id="apply">
        <div className="fr-apply-art"><img src={partnerImage} alt="Entrepreneur ready to build a ParcelX franchise business" /></div>
        <div className="fr-apply-content">
          <p className="fr-kicker">LET'S BUILD SOMETHING TOGETHER</p>
          <h2>Ready to build<br /><span>your shipping business?</span></h2>
          <p>Tell us a little about yourself. Our franchise team will connect with you to discuss the model and next steps.</p>
          <form className="fr-apply-form" onSubmit={submitForm}>
            <label>Full name<input required name="name" placeholder="Enter your name" /></label>
            <label>Mobile number<input required name="phone" type="tel" placeholder="+91 00000 00000" /></label>
            <label>Email address<input required name="email" type="email" placeholder="you@company.com" /></label>
            <label>City / State<input required name="location" placeholder="Where will you operate?" /></label>
            <label>Business name<input name="business" placeholder="Your business name" /></label>
            <label>Monthly shipment volume<select name="volume" defaultValue=""><option value="" disabled>Select volume</option><option>Below 500</option><option>500–2,000</option><option>2,000–5,000</option><option>5,000+</option></select></label>
            <button className="fr-button fr-form-submit" type="submit">Submit franchise enquiry <span>↗</span></button>
            {submitted && <p className="fr-form-note" role="status">Form preview submitted. Connect this form to your franchise lead endpoint before publishing.</p>}
          </form>
        </div>
      </section>

      <section className="fr-faq" id="faqs">
        <div className="fr-faq-heading"><p className="fr-kicker">GOOD QUESTIONS, CLEAR ANSWERS</p><h2>Everything you need<br /><span>to know before you start.</span></h2><p>Learn how the franchise model works and where ParcelX fits into your business.</p></div>
        <div className="fr-faq-list">
          {faqs.map(([question, answer], index) => (
            <article className={activeFaq === index ? "fr-faq-item is-active" : "fr-faq-item"} key={question}>
              <button type="button" aria-expanded={activeFaq === index} onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}><span>{question}</span><b>{activeFaq === index ? "−" : "+"}</b></button>
              {activeFaq === index && <p>{answer}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="fr-final-cta">
        <div><p className="fr-kicker">YOUR BRAND. OUR LOGISTICS.</p><h2>Let's build your<br /><span>shipping business.</span></h2></div>
        <a className="fr-button fr-button-light" href="#apply">Become a Franchise Partner <span>↗</span></a>
      </section>

      <footer className="fr-footer">
        <div className="fr-footer-main">
          <div className="fr-footer-brand"><img src={logo} alt="ParcelX" /><p>Helping entrepreneurs build branded shipping businesses with ready-to-use technology and logistics operations.</p></div>
          <div className="fr-footer-links"><div><strong>Explore</strong><a href="#model">The Model</a><a href="#platform">Platform</a><a href="#operations">Operations</a></div><div><strong>Get started</strong><a href="#apply">Become a Partner</a><a href="#faqs">FAQs</a><a href="https://seller.parcelx.in/login">Partner Login</a></div></div>
        </div>
        <div className="fr-footer-bottom"><span>© 2026 ParcelX. All rights reserved.</span><span>Built to move businesses forward.</span></div>
      </footer>
    </main>
  );
}

export default Franchise;