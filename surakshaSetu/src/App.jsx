import './App.css'
import { useState } from 'react'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <div className="brand">
          <span style={{ width: 10, height: 10, background: 'var(--leaf-500)', display: 'inline-block', borderRadius: 999 }} />
          SurakshaSetu
        </div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
          <a href="#services">Services</a>
        </div>
        <div className="cta-group">
          <button className="btn ghost">Emergency Call</button>
          <button className="btn secondary">Sign Up</button>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header id="home" className="hero">
      <div className="container hero-inner">
        <div>
          <h1 className="hero-title">Your Journey to Natural Wellness Starts Here</h1>
          <p className="hero-sub">Discover the ancient wisdom of Ayurveda combined with modern science. Find the perfect natural remedies for your well-being.</p>
          <div className="search-bar">
            <input placeholder="Search for Ayurvedic medicines..." />
            <button className="btn">Search</button>
          </div>
          <div className="chip-row">
            <span className="chip">Login</span>
            <span className="chip">Signup</span>
          </div>
        </div>
        <div className="hero-card">
          <img className="hero-ill" src="https://img.freepik.com/premium-photo/photorealistic-image-ayurveda-science-metaphysics_734790-5395.jpg" alt="Ayurveda" />
        </div>
      </div>
    </header>
  )
}

function TherapistModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    email: '',
    therapist: '',
    specialist: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Appointment request submitted! We will contact you soon.')
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Book with Therapist</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="therapist-form">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Address *</label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
              rows="3"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Therapist *</label>
              <select
                value={formData.therapist}
                onChange={(e) => setFormData({ ...formData, therapist: e.target.value })}
                required
              >
                <option value="">Select Therapist</option>
                <option value="Dr. Priya Sharma">Dr. Priya Sharma</option>
                <option value="Dr. Rajesh Kumar">Dr. Rajesh Kumar</option>
                <option value="Dr. Anjali Patel">Dr. Anjali Patel</option>
                <option value="Dr. Vikram Singh">Dr. Vikram Singh</option>
              </select>
            </div>
            <div className="form-group">
              <label>Specialist Area *</label>
              <select
                value={formData.specialist}
                onChange={(e) => setFormData({ ...formData, specialist: e.target.value })}
                required
              >
                <option value="">Select Specialization</option>
                <option value="Panchakarma">Panchakarma</option>
                <option value="Abhyanga">Abhyanga</option>
                <option value="Shirodhara">Shirodhara</option>
                <option value="Pizhichil">Pizhichil</option>
                <option value="Kizhi">Kizhi</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Additional Message</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows="3"
              placeholder="Any specific requirements or health concerns..."
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn">Book Appointment</button>
          </div>
        </form>
      </div>
    </div>
  )
}

function Features() {
  const [showTherapistModal, setShowTherapistModal] = useState(false)

  const items = [
    { title: 'Panchakarma Digital Twin', tag: 'Core Differentiator', desc: 'Auto-generate day-wise therapies, stock usage and patient instructions for each package.' },
    { title: 'AI Scheduling & Balancing', tag: 'Smart Ops', desc: 'Optimizes therapists, rooms, beds and stock before confirming bookings.' },
    { title: 'Patient Companion App', tag: 'Engagement', desc: 'Daily plan, reminders, consent, journaling and lifestyle nudges.' },
    { title: 'Therapist Assist Mode', tag: 'Guided', desc: 'Voice + visual steps with checklists. Auto-log time and consumables.', clickable: true },
    { title: 'Outcome & Research Hub', tag: 'Insights', desc: 'Track PROMs and therapy effectiveness; export anonymized datasets.' },
    { title: 'Offline-first Mode', tag: 'Resilient', desc: 'Record therapies without internet; sync when back online.' },
    { title: 'Business Modules', tag: 'Revenue', desc: 'Smart packages, GST billing, pharmacy stock and KPI dashboards.' },
  ]
  return (
    <section id="services" className="features">
      <div className="container">
        <h2>Why Clinics Choose SurakshaSetu</h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))' }}>
          {items.map((f, i) => (
            <div
              key={i}
              className={`feature-card ${f.clickable ? 'clickable' : ''}`}
              onClick={f.clickable ? () => setShowTherapistModal(true) : undefined}
            >
              <span className="tag">{f.tag}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              {f.clickable && <span className="click-hint">Click to book →</span>}
            </div>
          ))}
        </div>
      </div>
      <TherapistModal isOpen={showTherapistModal} onClose={() => setShowTherapistModal(false)} />
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'grid', gap: 24, gridTemplateColumns: '1fr', alignItems: 'start' }}>
        <div>
          <div className="brand" style={{ color: '#ffe9d2' }}>SurakshaSetu</div>
          <p>Making Ayurveda evidence-driven and delightful to experience.</p>
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#services">Services</a>
          <a href="#">Privacy</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </>
  )
}
