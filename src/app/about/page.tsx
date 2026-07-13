import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
};

export default function AboutPage() {
  return (
    <>
      <section className="section">
        <div className="container about-grid">
          <div className="sticky-intro section-head" data-reveal>
            <span className="eyebrow">About Page</span>
            <div className="lang-block">
              <h1 data-lang="en">About Siddhbali Hospital</h1>
              <h1 data-lang="hi">सिद्धबली हॉस्पिटल के बारे में</h1>
              <p data-lang="en">Siddhbali Hospital is presented as a modern, patient-centered healthcare institution under Devki Nandan Group, with realistic placeholder content prepared for future approval and replacement.</p>
              <p data-lang="hi">सिद्धबली हॉस्पिटल को देवकी नंदन ग्रुप के अंतर्गत एक आधुनिक, पेशेंट-केंद्रित हेल्थकेयर संस्थान के रूप में प्रस्तुत किया गया है, जहाँ आगे स्वीकृत सामग्री से बदलने योग्य यथार्थवादी प्लेसहोल्डर कंटेंट दिया गया है।</p>
            </div>
          </div>
          <div className="grid">
            <article className="glass-card" id="mission-vision" data-reveal>
              <h3>Mission</h3>
              <p data-lang="en">To deliver accessible, ethical, advanced and compassionate healthcare with dependable service standards.</p>
              <p data-lang="hi">सुलभ, नैतिक, उन्नत और करुणामय स्वास्थ्य सेवाएँ भरोसेमंद सेवा मानकों के साथ प्रदान करना।</p>
            </article>
            <article className="glass-card" data-reveal>
              <h3>Vision</h3>
              <p data-lang="en">To become a preferred healthcare destination known for quality, trust, and responsive patient care.</p>
              <p data-lang="hi">गुणवत्ता, भरोसे और तेज़ पेशेंट केयर के लिए पसंदीदा हेल्थकेयर डेस्टिनेशन बनना।</p>
            </article>
            <article className="glass-card" data-reveal>
              <h3>Values</h3>
              <div className="values-grid" style={{ marginTop: 'var(--space-4)' }}>
                <div className="feature-card">
                  <h4>Integrity</h4>
                  <p data-lang="en">Transparent and ethical healthcare practices.</p>
                  <p data-lang="hi">पारदर्शी और नैतिक स्वास्थ्य सेवाएँ।</p>
                </div>
                <div className="feature-card">
                  <h4>Compassion</h4>
                  <p data-lang="en">Empathy across the patient journey.</p>
                  <p data-lang="hi">पूरी पेशेंट जर्नी में संवेदनशीलता।</p>
                </div>
                <div className="feature-card">
                  <h4>Excellence</h4>
                  <p data-lang="en">Continuous service improvement and quality standards.</p>
                  <p data-lang="hi">लगातार सेवा सुधार और गुणवत्ता मानक।</p>
                </div>
                <div className="feature-card">
                  <h4>Patient Care</h4>
                  <p data-lang="en">Comfort, clarity and dignity in every interaction.</p>
                  <p data-lang="hi">हर इंटरैक्शन में आराम, स्पष्टता और सम्मान।</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section soft-surface" id="gallery">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Infrastructure Gallery</span>
            <div className="lang-block">
              <h2 data-lang="en">Hospital spaces designed for confidence and comfort</h2>
              <h2 data-lang="hi">भरोसे और आराम के लिए तैयार किए गए हॉस्पिटल स्पेस</h2>
            </div>
          </div>
          <div className="gallery-grid">
            <figure className="gallery-card tall" data-reveal>
              <div className="gallery-media"><img src="https://picsum.photos/seed/about-lobby/900/1200" alt="Hospital lobby placeholder" width={900} height={1200} loading="lazy" /></div>
              <figcaption data-lang="en">Reception and welcome zone placeholder visual.</figcaption>
              <figcaption data-lang="hi">रिसेप्शन और वेलकम ज़ोन का प्लेसहोल्डर विज़ुअल।</figcaption>
            </figure>
            <figure className="gallery-card" data-reveal>
              <div className="gallery-media"><img src="https://picsum.photos/seed/about-icu/900/900" alt="ICU placeholder" width={900} height={900} loading="lazy" /></div>
              <figcaption data-lang="en">Critical care environment placeholder visual.</figcaption>
              <figcaption data-lang="hi">क्रिटिकल केयर एरिया का प्लेसहोल्डर विज़ुअल।</figcaption>
            </figure>
            <figure className="gallery-card" data-reveal>
              <div className="gallery-media"><img src="https://picsum.photos/seed/about-diagnostics/900/900" alt="Diagnostics placeholder" width={900} height={900} loading="lazy" /></div>
              <figcaption data-lang="en">Diagnostics and treatment area placeholder visual.</figcaption>
              <figcaption data-lang="hi">डायग्नोस्टिक्स और ट्रीटमेंट एरिया का प्लेसहोल्डर विज़ुअल।</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
