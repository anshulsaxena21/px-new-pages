import React, { useState } from "react";
import logo from "../../src/images/ParcelX_Logo.svg";
import warehouseHero from "./assets/franchise-warehouse-hero.jpg";
import dashboard from "../fulfillment/assets/fulfillment-dashboard-laptop.png";
import partnerVisual from "../fulfillment/assets/fulfillment-technology-person-dashboard.png";
import "./Franchise.css";

const faqs = [
  ["What is a ParcelX Franchise?", "A ParcelX Franchise lets you run a shipping business under your own brand. You build your customer network and add shipment orders through your dashboard, while ParcelX manages the shipping operations."],
  ["Will I get my own branded platform?", "Yes. The franchise model includes a white-labelled platform configured around your business identity and the agreed onboarding scope."],
  ["Do I need my own courier network or vehicles?", "No. ParcelX provides access to its logistics infrastructure and coordinates the shipping operations covered under your franchise agreement."],
  ["What will I be responsible for?", "Your focus is building relationships with local businesses, onboarding customers and adding shipment orders through your platform."],
  ["Who manages pickups and deliveries?", "ParcelX coordinates courier allocation, pickup operations, shipment tracking and delivery workflows."],
  ["How does the partner earning model work?", "Commercial terms, partner margins and applicable fees are shared during the franchise discussion and depend on the agreed partner model."]
];

const steps = [
  ["01", "Build your network", "Bring local sellers, ecommerce brands and businesses on board."],
  ["02", "Add shipment orders", "Create shipment bookings through your own branded dashboard."],
  ["03", "ParcelX runs operations", "We coordinate courier allocation, pickup, tracking and delivery."],
  ["04", "Grow your business", "Stay close to customers and expand your shipping network."]
];

export default function Franchise() {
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
        <button className="fr-menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}><span /><span /></button>
        <nav className={mobileOpen ? "fr-nav is-open" : "fr-nav"} aria-label="Main navigation">
          <a href="#model" onClick={closeMenu}>Franchise model</a><a href="#platform" onClick={closeMenu}>Platform</a><a href="#how-it-works" onClick={closeMenu}>How it works</a><a href="#faqs" onClick={closeMenu}>FAQs</a>
        </nav>
        <div className="fr-header-actions"><a className="fr-login" href="https://seller.parcelx.in/login">Partner login</a><a className="fr-button fr-button-small" href="#apply">Apply for franchise <span>↗</span></a></div>
      </header>

      <section className="fr-hero" id="top">
        <div className="fr-hero-copy">
          <p className="fr-kicker"><span /> PARCELX FRANCHISE</p>
          <h1>Start your own<br />shipping business.<br /><em>We’ll run the logistics.</em></h1>
          <p className="fr-hero-description">Get your own branded shipping platform. Bring businesses on board, add shipment orders, and let ParcelX manage shipping operations from pickup to delivery.</p>
          <div className="fr-hero-actions"><a className="fr-button" href="#apply">Apply for franchise <span>↗</span></a><a className="fr-text-link" href="#how-it-works">See how it works <span>↓</span></a></div>
          <div className="fr-proof-strip"><div><strong>29,000+</strong><span>Serviceable pincodes*</span></div><i /><div><strong>220+</strong><span>Countries via Videsh*</span></div><i /><div><strong>Your brand</strong><span>Our logistics network</span></div></div>
          <small className="fr-footnote">*ParcelX network coverage; serviceability varies by shipment and location.</small>
        </div>
        <div className="fr-hero-visual">
          <div className="fr-hero-visual-bg" />
          <img className="fr-hero-warehouse" src={warehouseHero} alt="Parcel operations inside a modern logistics warehouse" />
          <div className="fr-hero-dashboard"><img src={dashboard} alt="ParcelX shipment dashboard shown on a laptop" /></div>
          <div className="fr-photo-caption"><span className="fr-status-dot" /><div><b>Shipping operations</b><small>Managed by ParcelX</small></div></div>
        </div>
      </section>

      <section className="fr-model-intro" id="model">
        <p className="fr-section-label">THE FRANCHISE MODEL</p>
        <div className="fr-intro-grid"><h2>The customer relationship is yours.<br /><span>The shipping operation is ours.</span></h2><div className="fr-intro-copy"><p>Build a shipping business without building a courier network from scratch. ParcelX gives you a white-labelled platform and the logistics infrastructure behind it.</p><p>You focus on customer acquisition and order entry. We take care of the work that moves every shipment.</p></div></div>
      </section>

      <section className="fr-platform" id="platform">
        <div className="fr-platform-image"><div className="fr-image-glow" /><img src={dashboard} alt="ParcelX dashboard with order, shipment and performance overview" /></div>
        <div className="fr-platform-copy"><p className="fr-kicker">YOUR BUSINESS WORKSPACE</p><h2>Your brand on the platform.<br /><em>ParcelX behind every order.</em></h2><p>Give your customers a branded shipping experience with a simple workspace to create orders, follow shipments and stay on top of daily activity.</p>
          <ul><li><span>01</span><div><b>White-labelled identity</b><small>Your platform, presented under your business brand.</small></div></li><li><span>02</span><div><b>Simple order entry</b><small>Add shipment and customer details from one place.</small></div></li><li><span>03</span><div><b>Shipment visibility</b><small>Follow order progress and access tracking updates.</small></div></li></ul>
        </div>
      </section>

      <section className="fr-capabilities"><div className="fr-capabilities-head"><p className="fr-kicker">BUILT AROUND YOUR DAY-TO-DAY</p><h2>Everything you need to run<br /><em>your shipping business.</em></h2></div>
        <div className="fr-capability-list"><article><span>01</span><h3>Your own<br />branded platform</h3><p>Give your business its own identity with a white-labelled shipping dashboard.</p></article><article><span>02</span><h3>Easy order<br />management</h3><p>Create shipment bookings and manage customer orders in one workspace.</p></article><article><span>03</span><h3>Pickup &amp; delivery<br />operations</h3><p>ParcelX coordinates courier allocation, pickups and delivery workflows.</p></article><article><span>04</span><h3>Business reports<br />&amp; insights</h3><p>Review order history, shipment status and business activity.</p></article></div>
      </section>

      <section className="fr-process" id="how-it-works"><div className="fr-process-heading"><p className="fr-kicker">A CLEAR DIVISION OF WORK</p><h2>Four steps. One shipping business.</h2></div><div className="fr-process-grid">{steps.map(([number,title,body]) => <article key={number}><span className="fr-process-number">{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>

      <section className="fr-operations"><div className="fr-operations-photo"><img src={warehouseHero} alt="Parcel inventory and logistics operations" /><div className="fr-operations-photo-note"><span>PARCELX OPERATIONS</span><b>From pickup to delivery.</b></div></div><div className="fr-operations-copy"><p className="fr-kicker">THE WORK BEHIND EVERY ORDER</p><h2>You grow the business.<br /><em>We run the logistics.</em></h2><p>Once an order is added, ParcelX coordinates the shipping workflow through its logistics infrastructure. You stay focused on serving customers while our team manages shipment movement.</p><div className="fr-ops-rows"><div><b>Courier allocation</b><span>Access to a multi-courier network.</span></div><div><b>Pickup coordination</b><span>Shipment pickup workflows.</span></div><div><b>Real-time tracking</b><span>Visibility as shipments move.</span></div><div><b>Delivery support</b><span>Operational help for exceptions.</span></div></div></div></section>

      <section className="fr-partner-visual"><div className="fr-partner-copy"><p className="fr-kicker">A PARTNER MODEL BUILT AROUND YOU</p><h2>You build the relationships.<br /><em>We support the shipment journey.</em></h2><p>Keep your attention on merchants and customers. ParcelX provides the platform and operational backbone that supports the shipping experience.</p></div><img src={partnerVisual} alt="A business owner preparing a parcel while reviewing shipment activity" /></section>

      <section className="fr-apply" id="apply"><div className="fr-apply-copy"><p className="fr-kicker">TAKE THE FIRST STEP</p><h2>Ready to build<br /><em>your shipping business?</em></h2><p>Tell us a little about yourself. Our franchise team will connect with you to discuss the model, requirements and next steps.</p><div className="fr-apply-promise"><span>01</span><div><b>Your own branded platform</b><small>A business identity customers can recognise.</small></div></div><div className="fr-apply-promise"><span>02</span><div><b>Logistics managed by ParcelX</b><small>Operational infrastructure behind every order.</small></div></div></div>
        <form className="fr-apply-form" onSubmit={submitForm}><div className="fr-form-heading"><span>FRANCHISE ENQUIRY</span><h3>Let’s talk business.</h3><p>Share your details and we’ll be in touch.</p></div><div className="fr-form-grid"><label>Full name<input required name="name" placeholder="Enter your name" /></label><label>Mobile number<input required name="phone" type="tel" placeholder="+91 00000 00000" /></label><label>Email address<input required name="email" type="email" placeholder="you@company.com" /></label><label>City / State<input required name="location" placeholder="Where will you operate?" /></label><label>Business name<input name="business" placeholder="Your business name" /></label><label>Monthly shipment volume<select name="volume" defaultValue=""><option value="" disabled>Select volume</option><option>Below 500</option><option>500–2,000</option><option>2,000–5,000</option><option>5,000+</option></select></label></div><button className="fr-button fr-form-submit" type="submit">Submit franchise enquiry <span>↗</span></button>{submitted && <p className="fr-form-note" role="status">Thanks for your interest. Connect this form to the franchise lead endpoint before launch.</p>}<small className="fr-privacy-note">Your details will only be used to contact you about this enquiry.</small></form>
      </section>

      <section className="fr-faq" id="faqs"><div className="fr-faq-heading"><p className="fr-kicker">NEED TO KNOW MORE?</p><h2>Good questions.<br /><em>Clear answers.</em></h2><p>Understand how the ParcelX Franchise works and what each side takes care of.</p></div><div className="fr-faq-list">{faqs.map(([question,answer],index)=><article className={activeFaq===index?"fr-faq-item is-active":"fr-faq-item"} key={question}><button type="button" aria-expanded={activeFaq===index} onClick={()=>setActiveFaq(activeFaq===index?-1:index)}><span>{question}</span><b>{activeFaq===index?"−":"+"}</b></button>{activeFaq===index&&<p>{answer}</p>}</article>)}</div></section>

      <footer className="fr-footer"><div className="fr-footer-main"><div className="fr-footer-brand"><img src={logo} alt="ParcelX" /><p>Build your branded shipping business with ParcelX technology and logistics infrastructure.</p></div><div className="fr-footer-links"><div><strong>Franchise</strong><a href="#model">The model</a><a href="#platform">Your platform</a><a href="#how-it-works">How it works</a></div><div><strong>Explore</strong><a href="#operations">Operations</a><a href="#faqs">FAQs</a><a href="#apply">Become a partner</a></div><div><strong>ParcelX</strong><a href="https://parcelx.in/">Website</a><a href="https://seller.parcelx.in/login">Partner login</a><a href="https://seller.parcelx.in/register">Get started</a></div></div></div><div className="fr-footer-bottom"><span>© 2026 ParcelX. All rights reserved.</span><span>Your brand. Our logistics.</span></div></footer>
    </main>
  );
}
