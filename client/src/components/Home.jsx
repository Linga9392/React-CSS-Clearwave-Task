import { useState } from "react";
import './Home.css';
import { Star, Plus, Shield, Activity, Users, Play, MoveRight } from "lucide-react";

export default function Home() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const testimonials = [
    { name: "Sarah Lindqvist", role: "Head of Operations · Stratum IO", review: "We replaced three separate tools with Clearwave and actually have fewer meetings now. The automation flows handle the handoffs our team used to spend mornings sorting out.", initials: "SL", big: true },
    { name: "Marcus Reyes", role: "Product Director · Meridian", review: "The mobile app alone justified the switch. I can review dashboards and approve tasks between meetings.", initials: "MR" },
    { name: "Priya Kapoor", role: "Engineering Lead · Vanta Labs", review: "Onboarding our 30-person team took one afternoon. The learning curve is genuinely flat.", initials: "PK" },
    { name: "Tom Wainwright", role: "CFO · Pulse HQ", review: "We can finally show stakeholders live data instead of preparing decks.", initials: "TW" },
    { name: "Aiko Nakamura", role: "CTO · Nexaflow", review: "Had a custom integration question answered in under two hours.", initials: "AN" }
  ];

  const integrations = [
    "Slack", "Google Sheets", "Google Drive", "Zapier", "Stripe", "GitHub", "Notion",
    "Mailchimp", "HubSpot", "Airtable", "Intercom", "Salesforce", "Figma", "Linear",
    "Jira", "Webflow"
  ];

  const faqs = [
    { q: "Is there a free trial?", a: "Yes! All plans come with a 14-day free trial. No credit card required." },
    { q: "How does pricing work for larger teams?", a: "Enterprise plans are custom priced based on team size and requirements." },
    { q: "Can I migrate data from another tool?", a: "Absolutely. We offer one-click migration from most popular tools." },
    { q: "What does the 99.9% uptime SLA mean?", a: "We guarantee 99.9% uptime monthly. If we don't meet it, you get service credits." },
    { q: "Is my data secure?", a: "Yes. We're SOC 2 Type II compliant and use bank-level encryption." }
  ];

  const phones = [
    { name: "Tasks", color: "blue", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400" },
    { name: "Login", color: "teal", img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=400" },
    { name: "Settings", color: "green", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400" },
    { name: "Analytics", color: "purple", img: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?q=80&w=400" },
    { name: "Dashboard", color: "orange", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=400" },
  ];

  return (
    <div className="page-wrapper">
      
      {/* 0. HERO + 5 PHONES SECTION */}
      <section id="app" className="hero-section">
        <div className="hero-content">
          <h1>Mobile App</h1> {/* "in your pocket" teesesanu */}
          <p>The Clearwave mobile app brings every dashboard, task, and notification to you.</p>
          <div className="hero-btns">
            <button className="btn-dark">Get Started <MoveRight/></button>
            <button className="btn-white"><Play/> Watch Demo</button>
          </div>
        </div>

        <div className="phone-grid">
          {phones.map(p => (
            <div className={`phone-card ${p.color}`} key={p.name}>
              <p className="phone-name">{p.name}</p>
              <img src={p.img} alt={p.name} />
            </div>
          ))}
        </div>
      </section>

      {/* 1. TESTIMONIALS SECTION */}
      <section className="testimonial-section">
        <p className="section-sub">Don't take our word for it — here's what real teams say after 90 days.</p>
        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <div key={t.name} className={`testimonial-card ${t.big ? 'big' : ''}`}>
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} />)}
              </div>
              <p className="review">"{t.review}"</p>
              <div className="author">
                <div className="avatar">{t.initials}</div>
                <div>
                  <p className="name">{t.name}</p>
                  <p className="role">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. INTEGRATIONS SECTION */}
      <section className="integration-section">
        <div className="section-head">
          <span className="badge">● INTEGRATIONS</span>
          <h2>Connects with your <br/> <span>existing stack</span></h2>
        </div>
        <div className="integration-grid">
          {integrations.map((app) => (
            <span key={app} className="integration-tag">{app}</span>
          ))}
        </div>
      </section>

      {/* 3. FAQ SECTION */}
      <section className="faq-section">
        <div className="faq-container">
          <div className="faq-left">
            <span className="badge">● FAQ</span>
            <h2>Questions, <br/> <span>answered</span></h2>
            <p>Can't find what you're looking for? Reach our team at <span className="email">hello@clearwave.io</span></p>
            <button className="expand-btn">+ Expand all</button>
          </div>

          <div className="faq-right">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button onClick={() => setOpenFAQ(openFAQ === i ? null : i)} className="faq-question">
                  {faq.q}
                  <span className="plus-icon"><Plus /></span>
                </button>
                {openFAQ === i && <p className="faq-answer">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}