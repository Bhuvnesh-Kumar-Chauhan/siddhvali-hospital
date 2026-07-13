import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pharmacy',
};

export default function PharmacyPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Pharmacy Page</span>
          <div className="lang-block">
            <h1 data-lang="en">24×7 Pharmacy Services</h1>
            <h1 data-lang="hi">24×7 फार्मेसी सेवाएं</h1>
            <p data-lang="en">This full dedicated section explains pharmacy services, online medicine ordering, upload prescription UI, FAQs and home delivery information.</p>
            <p data-lang="hi">यह पूरा समर्पित सेक्शन फार्मेसी सेवाओं, ऑनलाइन मेडिसिन ऑर्डरिंग, प्रिस्क्रिप्शन अपलोड UI, FAQ और होम डिलीवरी जानकारी को समझाता है।</p>
          </div>
        </div>
        <div className="about-grid">
          <article className="department-detail" data-reveal>
            <span className="eyebrow">Pharmacy Hero</span>
            <div className="pharmacy-media"><img src="https://picsum.photos/seed/pharmacy-main/900/520" alt="Pharmacy placeholder" width={900} height={520} loading="lazy" /></div>
            <h3 data-lang="en">About Pharmacy</h3>
            <h3 data-lang="hi">फार्मेसी के बारे में</h3>
            <p data-lang="en">Placeholder content around trusted supply, genuine medicines and integrated patient support.</p>
            <p data-lang="hi">विश्वसनीय सप्लाई, जेन्युइन मेडिसिन और इंटीग्रेटेड पेशेंट सपोर्ट से जुड़ा प्लेसहोल्डर कंटेंट।</p>
          </article>
          <article className="glass-card" data-reveal>
            <h3 data-lang="en">Online Medicine Ordering</h3>
            <h3 data-lang="hi">ऑनलाइन मेडिसिन ऑर्डरिंग</h3>
            <div className="process-grid" style={{ marginTop: 'var(--space-5)' }}>
              <article className="process-card"><span>1</span><h3>Upload Prescription</h3><p data-lang="en">Patients can share their prescription online.</p><p data-lang="hi">पेशेंट अपना प्रिस्क्रिप्शन ऑनलाइन शेयर कर सकते हैं।</p></article>
              <article className="process-card"><span>2</span><h3>Verification</h3><p data-lang="en">Pharmacy team verifies details and availability.</p><p data-lang="hi">फार्मेसी टीम डिटेल्स और उपलब्धता सत्यापित करती है।</p></article>
              <article className="process-card"><span>3</span><h3>Order Confirmation</h3><p data-lang="en">Price and order details are confirmed.</p><p data-lang="hi">कीमत और ऑर्डर डिटेल्स कन्फर्म की जाती हैं।</p></article>
              <article className="process-card"><span>4</span><h3>Home Delivery</h3><p data-lang="en">Medicines can be delivered to the patient.</p><p data-lang="hi">दवाइयाँ पेशेंट तक डिलीवर की जा सकती हैं।</p></article>
            </div>
          </article>
        </div>
        <div className="pharmacy-grid" style={{ marginTop: 'var(--space-8)' }}>
          <article className="medicine-card" data-reveal>
            <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg></div>
            <h3>Genuine Medicines</h3>
            <p data-lang="en">Quality-checked stock placeholders.</p>
            <p data-lang="hi">क्वालिटी-चेक्ड स्टॉक के प्लेसहोल्डर।</p>
          </article>
          <article className="medicine-card" data-reveal>
            <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg></div>
            <h3>24×7 Availability</h3>
            <p data-lang="en">Round-the-clock support placeholders.</p>
            <p data-lang="hi">24×7 सपोर्ट प्लेसहोल्डर।</p>
          </article>
          <article className="medicine-card" data-reveal>
            <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg></div>
            <h3>Fast Delivery</h3>
            <p data-lang="en">Delivery and dispatch workflow placeholders.</p>
            <p data-lang="hi">डिलीवरी और डिस्पैच वर्कफ़्लो प्लेसहोल्डर।</p>
          </article>
        </div>
        <div className="about-grid" style={{ marginTop: 'var(--space-8)' }}>
          <article className="upload-placeholder" data-reveal>
            <div className="feature-icon" style={{ marginInline: 'auto' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /><polyline points="16 16 12 12 8 16" /></svg>
            </div>
            <h3 data-lang="en">Upload Prescription</h3>
            <h3 data-lang="hi">प्रिस्क्रिप्शन अपलोड करें</h3>
            <p data-lang="en">No backend included. This is a polished UI placeholder section.</p>
            <p data-lang="hi">कोई बैकएंड शामिल नहीं है। यह एक पॉलिश्ड UI प्लेसहोल्डर सेक्शन है।</p>
            <input type="file" aria-label="Upload prescription placeholder" />
          </article>
          <article className="glass-card" data-reveal>
            <h3 data-lang="en">Home Delivery Information</h3>
            <h3 data-lang="hi">होम डिलीवरी जानकारी</h3>
            <p data-lang="en">Placeholder content for service areas, timing, medicine availability and order communication.</p>
            <p data-lang="hi">सेवा क्षेत्र, समय, दवा उपलब्धता और ऑर्डर कम्युनिकेशन के लिए प्लेसहोल्डर कंटेंट।</p>
          </article>
        </div>
        <div className="faq-grid" style={{ marginTop: 'var(--space-8)' }}>
          <article className="faq-item" data-reveal>
            <h3 data-lang="en">Can patients place medicine orders online?</h3>
            <h3 data-lang="hi">क्या पेशेंट ऑनलाइन मेडिसिन ऑर्डर कर सकते हैं?</h3>
            <p data-lang="en">Yes, this placeholder workflow supports prescription sharing and verification.</p>
            <p data-lang="hi">हाँ, यह प्लेसहोल्डर वर्कफ़्लो प्रिस्क्रिप्शन शेयरिंग और वेरिफिकेशन को सपोर्ट करता है।</p>
          </article>
          <article className="faq-item" data-reveal>
            <h3 data-lang="en">Are emergency medicines supported?</h3>
            <h3 data-lang="hi">क्या इमरजेंसी मेडिसिन सपोर्ट उपलब्ध है?</h3>
            <p data-lang="en">Placeholder answer: emergency medicine handling can be prioritized.</p>
            <p data-lang="hi">प्लेसहोल्डर उत्तर: इमरजेंसी मेडिसिन हैंडलिंग को प्राथमिकता दी जा सकती है।</p>
          </article>
          <article className="faq-item" data-reveal>
            <h3 data-lang="en">Is prescription verification required?</h3>
            <h3 data-lang="hi">क्या प्रिस्क्रिप्शन वेरिफिकेशन जरूरी है?</h3>
            <p data-lang="en">Placeholder answer: verification supports patient safety and compliance.</p>
            <p data-lang="hi">प्लेसहोल्डर उत्तर: वेरिफिकेशन पेशेंट सेफ्टी और कंप्लायंस के लिए जरूरी है।</p>
          </article>
        </div>
      </div>
    </section>
  );
}
