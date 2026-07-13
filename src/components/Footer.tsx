import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 'var(--space-4)' }}>
              <span className="brand-mark" aria-hidden="true">
                <img src="/logo.jpeg" alt="Siddhbali Hospital logo" width={52} height={52} style={{ borderRadius: '1rem', objectFit: 'cover' }} />
              </span>
              <span className="brand-copy"><strong>Siddhbali Hospital</strong><span>Devki Nandan Group</span></span>
            </div>
            <div className="lang-block">
              <p data-lang="en">Premium bilingual healthcare website concept with English as the primary language and Hindi as the secondary switchable language.</p>
              <p data-lang="hi">प्रीमियम द्विभाषी हेल्थकेयर वेबसाइट कॉन्सेप्ट, जिसमें इंग्लिश प्राथमिक भाषा है और हिंदी स्विच करके दिखाई जाती है।</p>
            </div>
          </div>
          <div>
            <h4>About</h4>
            <div className="grid">
              <Link href="/about">About Hospital</Link>
              <Link href="/about#mission-vision">Mission & Vision</Link>
              <Link href="/about#gallery">Infrastructure</Link>
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <div className="grid">
              <Link href="/departments">Departments</Link>
              <Link href="/doctors">Doctors</Link>
              <Link href="/pharmacy">Pharmacy</Link>
              <Link href="/facilities">Facilities</Link>
              <Link href="/emergency">Emergency</Link>
            </div>
          </div>
          <div>
            <h4>Contact</h4>
            <div className="grid">
              <Link href="/contact">Contact Page</Link>
              <Link href="/contact#appointment-block">Book Appointment</Link>
              <div className="social-row">
                <a href="#" aria-label="Facebook placeholder">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </a>
                <a href="#" aria-label="Instagram placeholder">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                </a>
                <a href="#" aria-label="LinkedIn placeholder">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
                <a href="#" aria-label="YouTube placeholder">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Siddhbali Hospital (Devki Nandan Group). All rights reserved.</span>
          <span>Designed and maintained by
            <img src="/companylogo.webp" alt="12TwentyOneWebCraft logo" width="40" height="40" style={{margin:'0 8px',verticalAlign:'middle',display:'inline-block',borderRadius:'50%',width:'clamp(32px,4vw,48px)',height:'clamp(32px,4vw,48px)'}} />
            12TwentyOneWebCraft</span>
        </div>
      </div>
    </footer>
  );
}
