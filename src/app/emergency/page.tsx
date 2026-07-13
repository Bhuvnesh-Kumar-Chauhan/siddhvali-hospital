import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Emergency',
};

export default function EmergencyPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="emergency-banner" data-reveal>
          <div className="emergency-grid">
            <div className="lang-block">
              <span className="eyebrow" style={{ background: 'rgba(255,255,255,.16)', color: '#fff' }}>Emergency Page</span>
              <h1 data-lang="en" style={{ color: '#fff' }}>24×7 Emergency Services</h1>
              <h1 data-lang="hi" style={{ color: '#fff' }}>24×7 इमरजेंसी सेवाएं</h1>
              <p data-lang="en">Large red emergency CTA with placeholder emergency contact, ambulance support and emergency care process messaging.</p>
              <p data-lang="hi">बड़े रेड इमरजेंसी CTA के साथ प्लेसहोल्डर इमरजेंसी कॉन्टैक्ट, एम्बुलेंस सपोर्ट और केयर प्रोसेस मैसेजिंग।</p>
              <div className="btn-group" style={{ marginTop: 'var(--space-4)' }}>
                <Link className="btn btn-primary" href="tel:+910000000000">Call Emergency</Link>
                <Link className="btn btn-secondary" href="/contact" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.24)' }}>Share Details</Link>
              </div>
            </div>
            <div className="grid">
              <article className="glass-card" style={{ background: 'rgba(255,255,255,.12)', color: '#fff', borderColor: 'rgba(255,255,255,.16)' }} data-reveal>
                <h3 data-lang="en">Emergency Contact Placeholder</h3>
                <h3 data-lang="hi">इमरजेंसी कॉन्टैक्ट प्लेसहोल्डर</h3>
                <p style={{ color: 'rgba(255,255,255,.84)' }} data-lang="en">+91-00000-00000 · Ambulance support placeholder · Fast triage coordination placeholder.</p>
                <p style={{ color: 'rgba(255,255,255,.84)' }} data-lang="hi">+91-00000-00000 · एम्बुलेंस सपोर्ट प्लेसहोल्डर · फास्ट ट्रायेज़ कोऑर्डिनेशन प्लेसहोल्डर।</p>
              </article>
              <article className="glass-card" style={{ background: 'rgba(255,255,255,.12)', color: '#fff', borderColor: 'rgba(255,255,255,.16)' }} data-reveal>
                <h3 data-lang="en">Emergency Care Process</h3>
                <h3 data-lang="hi">इमरजेंसी केयर प्रक्रिया</h3>
                <p style={{ color: 'rgba(255,255,255,.84)' }} data-lang="en">Arrival, assessment, stabilization, specialist escalation and family communication workflow placeholder.</p>
                <p style={{ color: 'rgba(255,255,255,.84)' }} data-lang="hi">आगमन, असेसमेंट, स्टैबिलाइज़ेशन, स्पेशलिस्ट एस्केलेशन और फैमिली कम्युनिकेशन का वर्कफ़्लो प्लेसहोल्डर।</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
