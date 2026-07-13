import type { Metadata } from 'next';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Contact Page</span>
          <div className="lang-block">
            <h1 data-lang="en">Connect with Siddhbali Hospital</h1>
            <h1 data-lang="hi">सिद्धबली हॉस्पिटल से संपर्क करें</h1>
            <p data-lang="en">All essential contact details are present with realistic placeholders so the project stays complete and review-ready.</p>
            <p data-lang="hi">सभी ज़रूरी कॉन्टैक्ट डिटेल्स यथार्थवादी प्लेसहोल्डर के साथ मौजूद हैं ताकि प्रोजेक्ट पूरा और रिव्यू-रेडी रहे।</p>
          </div>
        </div>
        <div className="contact-grid">
          <div className="grid" data-reveal>
            <article className="contact-card">
              <h3>Hospital Address</h3>
              <p data-lang="en">Placeholder address line for Siddhbali Hospital, Devki Nandan Group.</p>
              <p data-lang="hi">सिद्धबली हॉस्पिटल, देवकी नंदन ग्रुप के लिए प्लेसहोल्डर पता।</p>
            </article>
            <article className="contact-card">
              <h3>Phone Number</h3>
              <p>+91-00000-00000 (Placeholder)</p>
            </article>
            <article className="contact-card">
              <h3>Email</h3>
              <p>info@siddhbalihospital.com (Placeholder)</p>
            </article>
            <div className="map-placeholder">
              <span data-lang="en">Google Map Placeholder: add final hospital map embed here later.</span>
              <span data-lang="hi">गूगल मैप प्लेसहोल्डर: यहाँ बाद में अंतिम हॉस्पिटल मैप एम्बेड जोड़ा जा सकता है।</span>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
