import React, { useState } from "react";
import logo from "../../src/images/ParcelX_Logo.svg";
import warehouseHero from "./assets/franchise-warehouse-hero.jpg";
import dashboard from "../fulfillment/assets/fulfillment-dashboard-laptop.png";
import warehouseShelves from "../fulfillment/assets/fulfillment-hero-warehouse.png";
import "./Franchise.css";

const faqs = [
  ["What is a ParcelX Franchise?", "A ParcelX Franchise lets you run a shipping business under your own brand. You build your customer network and add shipment orders through your dashboard, while ParcelX manages the shipping operations."],
  ["Will I get my own branded platform?", "The franchise model includes a white-labelled platform configured around your business identity and the agreed onboarding scope."],
  ["Do I need my own courier network or vehicles?", "No. ParcelX provides access to its logistics infrastructure and coordinates the shipping operations covered under your franchise agreement."],
  ["What will I be responsible for?", "Your focus is building relationships with local businesses, onboarding customers and adding their shipment orders through your platform."],
  ["Who manages pickups and deliveries?", "ParcelX coordinates courier allocation, pickup operations, shipment tracking and delivery workflows."],
  ["How does the partner earning model work?", "Commercial terms, partner margins and applicable fees are discussed during the franchise conversation and depend on the agreed partner model."]
];

const process = [
  ["01", "Bring businesses on board", "Build relationships with sellers and local businesses that need shipping."],
  ["02", "Add the shipment order", "Enter pickup, delivery and parcel details in your branded dashboard."],
  ["03", "ParcelX takes over", "Our team coordinates courier allocation, pickup, tracking and delivery."],
  ["04", "Grow your network", "Stay close to your customers and expand your shipping business."]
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
          <a href="#model" onClick={closeMenu}>The model</a>
          <a href="#platform" onClick={closeMenu}>Platform</a>
          <a href="#process" onClick={closeMenu}>How it works</a>
          <a href="#faqs" onClick={closeMenu}>FAQs</a>
        </nav>
        <div className="fr-header-actions">
          <a className="fr-login" href="https://seller.parcelx.in/login">Partner login</a>
          <a className="fr-button fr-button-small" href="#apply">Apply for franchise <span>↗</span></a>
        </div>
      </header>

      <section className="fr-hero" id="top">
        <div className="fr-hero-copy">
          <p className="fr-kicker"><span /> PARCELX FRANCHISE</p>
          <h1>Build your<br />shipping business.<br /><em>We’ll move every parcel.</em></h1>
          <p className="fr-hero-description">Run your own branded shipping business without building a courier network. Bring customers on board, add orders through your dashboard, and let ParcelX manage the logistics.</p>
          <div className="fr-hero-actions">
            <a className="fr-button" href="#apply">Become a franchise partner <span>↗</span></a>
            <a className="fr-text-link" href="#process">See how it works <span>↓</span></a>
          </div>
          <div className="fr-hero-stats">
            <div><strong>29,000+</strong><span>Serviceable pincodes*</span></div>
            <div><strong>220+</strong><span>Countries via Videsh*</span></div>
            <div><strong>One platform</strong><span>Your brand, our operations</span></div>
          </div>
          <small className="fr-footnote">*ParcelX network figures; serviceability depends on shipment and location.</small>
        </div>
        <div className="fr-hero-image">
          <img src={warehouseHero} alt="ParcelX franchise partner in a modern parcel warehouse" />
          <div className="fr-hero-image-label"><span /> Logistics infrastructure, ready to work for your business</div>
        </div>
      </section>

      <section className="fr-model" id="model">
        <div className="fr-section-index">01 / THE FRANCHISE MODEL</div>
        <div className="fr-model-head">
          <h2>You own the customer relationship.<br /><em>We own the shipping complexity.</em></h2>
          <p>ParcelX gives you the branded platform and logistics infrastructure to build a shipping business. You focus on finding and serving customers; we manage the operations behind each order.</p>
        </div>
        <div className="fr-responsibility">
          <article>
            <span className="fr-responsibility-label">YOUR BUSINESS</span>
            <h3>Build the network.</h3>
            <ul>
              <li>Acquire and onboard local businesses</li>
              <li>Build relationships with merchants</li>
              <li>Add shipment orders through your dashboard</li>
              <li>Grow your brand and customer base</li>
            </ul>
          </article>
          <article>
            <span className="fr-responsibility-label">PARCELX OPERATIONS</span>
            <h3>Move the shipments.</h3>
            <ul>
              <li>Courier allocation and booking</li>
              <li>Pickup coordination</li>
              <li>Shipment tracking and updates</li>
              <li>Delivery and exception workflows</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="fr-platform" id="platform">
        <div className="fr-platform-visual">
          <img src={dashboard} alt="ParcelX shipping dashboard showing order activity, shipment status and analytics" />
          <span className="fr-visual-caption">A clearer view of every order.</span>
        </div>
        <div className="fr-platform-copy">
          <div className="fr-section-index">02 / YOUR WHITE-LABEL PLATFORM</div>
          <h2>Your brand up front.<br /><em>ParcelX behind the scenes.</em></h2>
          <p>A simple workspace for your team to create shipment orders, review activity and follow parcel movement—presented under your business identity.</p>
          <div className="fr-platform-list">
            <div><span>01</span><p><b>Your branded experience</b><small>A platform configured around your business identity.</small></p></div>
            <div><span>02</span><p><b>Simple shipment entry</b><small>Add parcel, pickup and delivery details in one place.</small></p></div>
            <div><span>03</span><p><b>Order and tracking visibility</b><small>Follow shipment progress from a single workspace.</small></p></div>
          </div>
        </div>
      </section>

      <section className="fr-capabilities">
        <div className="fr-section-index">03 / WHAT YOU GET</div>
        <div className="fr-capabilities-heading">
          <h2>Everything your shipping business needs.<br /><em>Nothing you need to build from scratch.</em></h2>
          <p>Technology, courier access and operational support—brought together through the ParcelX franchise model.</p>
        </div>
        <div className="fr-capability-row">
          <article><span>01</span><h3>White-label platform</h3><p>Your business identity across the partner experience.</p></article>
          <article><span>02</span><h3>Order management</h3><p>Create bookings and manage shipment details.</p></article>
          <article><span>03</span><h3>Courier network</h3><p>Access shipping options through ParcelX.</p></article>
          <article><span>04</span><h3>Operational support</h3><p>Pickup, tracking and delivery coordination.</p></article>
        </div>
      </section>

      <section className="fr-process" id="process">
        <div className="fr-process-top">
          <div className="fr-section-index">04 / HOW IT WORKS</div>
          <h2>From your first customer<br /><em>to their doorstep.</em></h2>
          <p>A straightforward division of work. You create demand and add the order; ParcelX takes care of the shipping journey.</p>
        </div>
        <div className="fr-process-steps">
          {process.map(([number, title, body]) => (
            <article key={number}>
              <span className="fr-process-number">{number}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fr-operations">
        <div className="fr-operations-copy">
          <div className="fr-section-index">05 / THE OPERATIONS BACKBONE</div>
          <h2>Keep your attention<br />on the business.<br /><em>We’ll handle the movement.</em></h2>
          <p>After you create an order, ParcelX coordinates the shipping workflow through its logistics network. Your dashboard keeps you informed while our team manages the operational side.</p>
          <a className="fr-inline-link" href="#apply">Discuss the franchise model <span>↗</span></a>
        </div>
        <div className="fr-operations-visual">
          <img src={warehouseShelves} alt="Parcels organised on warehouse shelves, ready for shipping operations" />
          <span>THE PARCELX LOGISTICS NETWORK</span>
        </div>
      </section>

      <section className="fr-apply" id="apply">
        <div className="fr-apply-copy">
          <div className="fr-section-index">06 / BECOME A PARTNER</div>
          <h2>Let’s build your<br /><em>shipping business.</em></h2>
          <p>Tell us a little about your business and where you want to operate. Our franchise team will get in touch to discuss the model and next steps.</p>
          <div className="fr-apply-note"><span>01</span><div><b>Your brand. Your customers.</b><small>Build the business in your market.</small></div></div>
          <div className="fr-apply-note"><span>02</span><div><b>ParcelX-powered operations.</b><small>We manage the shipping workflow.</small></div></div>
        </div>
        <form className="fr-apply-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
          <div className="fr-form-head"><span>FRANCHISE ENQUIRY</span><h3>Start a conversation.</h3></div>
          <div className="fr-form-grid">
            <label>Full name<input required name="name" placeholder="Your name" /></label>
            <label>Mobile number<input required name="phone" type="tel" placeholder="+91" /></label>
            <label>Email address<input required name="email" type="email" placeholder="you@company.com" /></label>
            <label>City / State<input required name="location" placeholder="Your operating city" /></label>
            <label>Business name<input name="business" placeholder="Business name (optional)" /></label>
            <label>Monthly shipment volume<select name="volume" defaultValue=""><option value="" disabled>Select volume</option><option>Below 500</option><option>500–2,000</option><option>2,000–5,000</option><option>5,000+</option></select></label>
          </div>
          <button className="fr-button fr-form-submit" type="submit">Submit franchise enquiry <span>↗</span></button>
          {submitted && <p className="fr-form-note" role="status">Thank you for your interest. This enquiry form still needs a lead-submission integration before launch.</p>}
          <small className="fr-privacy-note">Your information will only be used to follow up on this franchise enquiry.</small>
        </form>
      </section>

      <section className="fr-faq" id="faqs">
        <div className="fr-faq-heading">
          <div className="fr-section-index">07 / FAQs</div>
          <h2>Questions before<br /><em>you get started?</em></h2>
          <p>Understand the partner role, the platform and the logistics operations handled by ParcelX.</p>
        </div>
        <div className="fr-faq-list">
          {faqs.map(([question, answer], index) => (
            <article className={activeFaq === index ? "fr-faq-item is-active" : "fr-faq-item"} key={question}>
              <button type="button" aria-expanded={activeFaq === index} onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}>
                <span>{question}</span><b>{activeFaq === index ? "−" : "+"}</b>
              </button>
              {activeFaq === index && <p>{answer}</p>}
            </article>
          ))}
        </div>
      </section>

      <footer className="fr-footer">
        <div className="fr-footer-main">
          <div className="fr-footer-brand"><img src={logo} alt="ParcelX" /><p>Build your branded shipping business with ParcelX technology and logistics infrastructure.</p></div>
          <div className="fr-footer-links">
            <div><strong>Franchise</strong><a href="#model">The model</a><a href="#platform">Your platform</a><a href="#process">How it works</a></div>
            <div><strong>Explore</strong><a href="#operations">Operations</a><a href="#faqs">FAQs</a><a href="#apply">Become a partner</a></div>
            <div><strong>ParcelX</strong><a href="https://parcelx.in/">Website</a><a href="https://seller.parcelx.in/login">Partner login</a><a href="https://seller.parcelx.in/register">Get started</a></div>
          </div>
        </div>
        <div className="fr-footer-bottom"><span>© 2026 ParcelX. All rights reserved.</span><span>Your brand. Our logistics.</span></div>
      </footer>
    </main>
  );
}