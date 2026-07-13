import type { Metadata } from 'next';
import Link from 'next/link';
import AnimatedCounter from '@/components/AnimatedCounter';
import TestimonialCarousel from '@/components/TestimonialCarousel';

export const metadata: Metadata = {
  title: 'Home',
};

export default function HomePage() {
  return (
    <>
      <section className="hero section">
        <div className="container hero-shell">
          <div className="hero-copy" data-reveal>
            <span className="eyebrow">Premium Multi-Specialty Care</span>
            <div className="lang-block">
              <h1 data-lang="en">Siddhbali Hospital<br />Advanced Healthcare with Compassion</h1>
              <h1 data-lang="hi">सिद्धबली हॉस्पिटल<br />करुणा के साथ उन्नत स्वास्थ्य सेवाएं</h1>
              <p data-lang="en">Providing comprehensive healthcare services with experienced specialists, advanced medical technology, and patient-centered care. All unavailable information is shown as premium placeholder content for later replacement.</p>
              <p data-lang="hi">अनुभवी विशेषज्ञों, आधुनिक मेडिकल टेक्नोलॉजी और पेशेंट-केंद्रित देखभाल के साथ व्यापक स्वास्थ्य सेवाएं। जहाँ वास्तविक जानकारी उपलब्ध नहीं है, वहाँ बाद में बदलने योग्य प्रीमियम प्लेसहोल्डर कंटेंट दिया गया है।</p>
            </div>
            <div className="btn-group">
              <Link className="btn btn-primary" href="/contact#appointment-block">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" /></svg>
                <span data-lang="en">Book Appointment</span><span data-lang="hi">अपॉइंटमेंट बुक करें</span>
              </Link>
              <Link className="btn btn-secondary" href="/emergency">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg>
                <span data-lang="en">Emergency Services</span><span data-lang="hi">इमरजेंसी सेवाएं</span>
              </Link>
            </div>
            <div className="hero-grid-meta">
              <div className="mini-metric"><strong>24×7</strong><span data-lang="en">Emergency, ICU and pharmacy support</span><span data-lang="hi">इमरजेंसी, आईसीयू और फार्मेसी सपोर्ट</span></div>
              <div className="mini-metric"><strong>15+</strong><span data-lang="en">Placeholder specialists across key departments</span><span data-lang="hi">मुख्य विभागों में प्लेसहोल्डर विशेषज्ञ</span></div>
            </div>
          </div>
          <div className="grid" data-reveal>
            <article className="hero-card">
              <div className="doctor-illustration" aria-label="Doctor and hospital placeholder visual"></div>
              <div className="btn-group" style={{ marginTop: 'var(--space-4)' }}>
                <span className="tag"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg> ICU Ready</span>
                <span className="tag"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg> Rapid Triage</span>
              </div>
            </article>
            <aside className="floating-badge">
              <div className="lang-block">
                <strong data-lang="en">Patient-first experience</strong>
                <strong data-lang="hi">पेशेंट-फर्स्ट अनुभव</strong>
                <p data-lang="en">Premium reception, clear workflows, and confidence-building care journeys are highlighted here as conversion-focused placeholder messaging.</p>
                <p data-lang="hi">प्रीमियम रिसेप्शन, स्पष्ट प्रक्रियाएँ और भरोसा बढ़ाने वाली केयर जर्नी यहाँ कन्वर्ज़न-फोकस्ड प्लेसहोल्डर मैसेजिंग के रूप में दिखाई गई हैं।</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="section soft-surface">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Quick Services</span>
            <div className="lang-block">
              <h2 data-lang="en">Fast access to essential medical specialties</h2>
              <h2 data-lang="hi">जरूरी मेडिकल स्पेशलिटी तक तेज़ पहुँच</h2>
              <p data-lang="en">Every card below uses bilingual placeholder copy so the site feels complete in both languages before final client content arrives.</p>
              <p data-lang="hi">नीचे दिए गए हर कार्ड में द्विभाषी प्लेसहोल्डर कंटेंट है ताकि अंतिम क्लाइंट कंटेंट आने से पहले भी वेबसाइट दोनों भाषाओं में पूरी लगे।</p>
            </div>
          </div>
          <div className="services-grid">
            <article className="card" data-reveal>
              <div className="card-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 4l8 16M8 20l8-16" /><circle cx="4" cy="6" r="2.5" /><circle cx="4" cy="18" r="2.5" /></svg></div>
              <h3>General Surgery</h3>
              <p data-lang="en">Planned and emergency surgical care with pre-op and post-op support placeholder messaging.</p>
              <p data-lang="hi">प्री-ऑप और पोस्ट-ऑप सपोर्ट के साथ नियोजित और इमरजेंसी सर्जिकल केयर का प्लेसहोल्डर विवरण।</p>
              <Link href="/departments">Learn More</Link>
            </article>
            <article className="card" data-reveal>
              <div className="card-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M13 15v5a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V9" /></svg></div>
              <h3>General Medicine</h3>
              <p data-lang="en">Physician-led diagnosis, consultation and long-term disease management placeholders.</p>
              <p data-lang="hi">फिजिशियन-नेतृत्व वाले डायग्नोसिस, कंसल्टेशन और लॉन्ग-टर्म डिज़ीज़ मैनेजमेंट का प्लेसहोल्डर विवरण।</p>
              <Link href="/departments">Learn More</Link>
            </article>
            <article className="card" data-reveal>
              <div className="card-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a5 5 0 0 0-5 5v1c0 1.5 1 2.5 2 3v4h6v-4c1-.5 2-1.5 2-3V7a5 5 0 0 0-5-5z" /><path d="M7 15c-2 1-3 3-3 5h16c0-2-1-4-3-5" /></svg></div>
              <h3>Obs & Gynecology</h3>
              <p data-lang="en">Women&apos;s health, routine care and maternity support placeholder presentation.</p>
              <p data-lang="hi">महिला स्वास्थ्य, रूटीन केयर और मैटरनिटी सपोर्ट का प्लेसहोल्डर प्रस्तुतीकरण।</p>
              <Link href="/departments">Learn More</Link>
            </article>
            <article className="card" data-reveal>
              <div className="card-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20" /><circle cx="12" cy="12" r="10" /></svg></div>
              <h3>Pharmacy</h3>
              <p data-lang="en">Round-the-clock pharmacy support with online medicine ordering workflow.</p>
              <p data-lang="hi">ऑनलाइन मेडिसिन ऑर्डरिंग वर्कफ़्लो के साथ 24×7 फार्मेसी सपोर्ट।</p>
              <Link href="/pharmacy">Learn More</Link>
            </article>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Why Choose Siddhbali</span>
            <div className="lang-block">
              <h2 data-lang="en">A clean, trustworthy and conversion-focused care experience</h2>
              <h2 data-lang="hi">साफ, भरोसेमंद और कन्वर्ज़न-फोकस्ड केयर अनुभव</h2>
              <p data-lang="en">The section below is written as realistic premium hospital content so the website is presentation-ready from day one.</p>
              <p data-lang="hi">नीचे का सेक्शन प्रीमियम हॉस्पिटल स्टाइल में लिखा गया है ताकि वेबसाइट पहले दिन से ही प्रेज़ेंटेशन-रेडी लगे।</p>
            </div>
          </div>
          <div className="why-grid">
            <article className="info-card" data-reveal>
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg></div>
              <h3>Experienced Doctors</h3>
              <p data-lang="en">Specialist consultations supported by patient-friendly communication.</p>
              <p data-lang="hi">विशेषज्ञ परामर्श, पेशेंट-फ्रेंडली कम्युनिकेशन के साथ।</p>
            </article>
            <article className="info-card" data-reveal>
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="8" y1="8" x2="8" y2="12" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="16" y1="8" x2="16" y2="12" /><line x1="8" y1="16" x2="16" y2="16" /></svg></div>
              <h3>Modern Infrastructure</h3>
              <p data-lang="en">Smartly planned spaces designed for comfort and confidence.</p>
              <p data-lang="hi">आराम और भरोसे के लिए डिज़ाइन किए गए आधुनिक स्पेस।</p>
            </article>
            <article className="info-card" data-reveal>
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg></div>
              <h3>24×7 Emergency</h3>
              <p data-lang="en">Always-available emergency response and triage support.</p>
              <p data-lang="hi">हमेशा उपलब्ध इमरजेंसी रिस्पॉन्स और ट्रायेज सपोर्ट।</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section soft-surface">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Hospital Statistics</span>
            <div className="lang-block">
              <h2 data-lang="en">Project brief numbers brought to life</h2>
              <h2 data-lang="hi">प्रोजेक्ट ब्रीफ के आंकड़ों को प्रीमियम तरीके से दिखाया गया है</h2>
              <p data-lang="en">These values are placeholders from your brief and can be updated later with real hospital data.</p>
              <p data-lang="hi">ये आंकड़े आपके ब्रीफ के प्लेसहोल्डर हैं, जिन्हें बाद में वास्तविक हॉस्पिटल डेटा से बदला जा सकता है।</p>
            </div>
          </div>
          <div className="stats-grid">
            <article className="stat-card" data-reveal>
              <AnimatedCounter target={10000} suffix="+" />
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></svg> Patients Served</span>
            </article>
            <article className="stat-card" data-reveal>
              <AnimatedCounter target={25} suffix="+" />
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4v16" /><path d="M2 8h18a2 2 0 0 1 2 2v10" /><path d="M2 17h20" /><path d="M6 8v9" /></svg> Beds</span>
            </article>
            <article className="stat-card" data-reveal>
              <AnimatedCounter target={15} suffix="+" />
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg> Specialists</span>
            </article>
            <article className="stat-card" data-reveal>
              <AnimatedCounter target={24} suffix="×7" />
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg> Emergency</span>
            </article>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Featured Doctors</span>
            <div className="lang-block">
              <h2 data-lang="en">Highlighting specialists and complete doctor cards</h2>
              <h2 data-lang="hi">विशेषज्ञों और पूरी डॉक्टर कार्ड प्रस्तुति को हाइलाइट किया गया है</h2>
              <p data-lang="en">All doctor details not supplied are intentionally shown as premium placeholders for future replacement.</p>
              <p data-lang="hi">जो डॉक्टर डिटेल्स उपलब्ध नहीं हैं, उन्हें आगे बदलने योग्य प्रीमियम प्लेसहोल्डर के रूप में दिखाया गया है।</p>
            </div>
          </div>
          <div className="doctors-grid">
            <article className="doctor-card" data-reveal>
              <div className="doctor-photo"><img src="https://picsum.photos/seed/puneet-home/600/520" alt="Dr Puneet Bansal placeholder" width={600} height={520} loading="lazy" /></div>
              <h3>Dr. Puneet Bansal</h3>
              <p>General Surgeon</p>
              <span className="pill">Qualification Placeholder</span>
              <span className="pill">Experience Placeholder</span>
            </article>
            <article className="doctor-card" data-reveal>
              <div className="doctor-photo"><img src="https://picsum.photos/seed/shweta-home/600/520" alt="Dr Shweta Bansal placeholder" width={600} height={520} loading="lazy" /></div>
              <h3>Dr. Shweta Bansal</h3>
              <p>Dental Surgeon</p>
              <span className="pill">Qualification Placeholder</span>
              <span className="pill">Experience Placeholder</span>
            </article>
            <article className="doctor-card" data-reveal>
              <div className="doctor-photo"><img src="https://picsum.photos/seed/doc-home-1/600/520" alt="Doctor 1 placeholder" width={600} height={520} loading="lazy" /></div>
              <h3>Doctor 1</h3>
              <p>Department Placeholder</p>
              <span className="pill">Qualification Placeholder</span>
            </article>
            <article className="doctor-card" data-reveal>
              <div className="doctor-photo"><img src="https://picsum.photos/seed/doc-home-2/600/520" alt="Doctor 2 placeholder" width={600} height={520} loading="lazy" /></div>
              <h3>Doctor 2</h3>
              <p>Department Placeholder</p>
              <span className="pill">Qualification Placeholder</span>
            </article>
          </div>
        </div>
      </section>
      <section className="section soft-surface">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Testimonials</span>
            <div className="lang-block">
              <h2 data-lang="en">Patient trust presented through a premium slider</h2>
              <h2 data-lang="hi">पेशेंट भरोसा एक प्रीमियम स्लाइडर के जरिए दिखाया गया है</h2>
              <p data-lang="en">These testimonials are placeholders crafted to support hospital-style trust building.</p>
              <p data-lang="hi">ये टेस्टिमोनियल्स प्लेसहोल्डर हैं, जिन्हें हॉस्पिटल-स्टाइल ट्रस्ट बिल्डिंग के लिए तैयार किया गया है।</p>
            </div>
          </div>
          <TestimonialCarousel />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cta-strip" data-reveal>
            <div className="cta-shell">
              <div className="lang-block">
                <span className="eyebrow" style={{ background: 'rgba(255,255,255,.14)', color: '#fff' }}>Appointment CTA</span>
                <h2 data-lang="en" style={{ color: '#fff' }}>Book Appointment Now</h2>
                <h2 data-lang="hi" style={{ color: '#fff' }}>अभी अपॉइंटमेंट बुक करें</h2>
                <p data-lang="en">Use this full-width CTA to push direct appointment conversions through form, call, or WhatsApp integration later.</p>
                <p data-lang="hi">इस फुल-विथ CTA का उपयोग आगे चलकर फॉर्म, कॉल या व्हाट्सऐप इंटीग्रेशन के जरिए अपॉइंटमेंट कन्वर्ज़न बढ़ाने के लिए किया जा सकता है।</p>
              </div>
              <div className="btn-group">
                <Link className="btn btn-primary" href="/contact#appointment-block">Request Appointment</Link>
                <Link className="btn btn-secondary" href="/doctors" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.2)' }}>View Doctors</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
