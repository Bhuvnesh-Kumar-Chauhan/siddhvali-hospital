import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Facilities',
};

export default function FacilitiesPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Facilities Page</span>
          <div className="lang-block">
            <h1 data-lang="en">Modern Care Facilities</h1>
            <h1 data-lang="hi">आधुनिक केयर फैसिलिटीज़</h1>
            <p data-lang="en">Facility blocks include ICU, emergency, diagnostics, patient rooms and pharmacy with bilingual placeholder descriptions.</p>
            <p data-lang="hi">फैसिलिटी ब्लॉक्स में ICU, इमरजेंसी, डायग्नोस्टिक्स, पेशेंट रूम और फार्मेसी शामिल हैं, जिनमें द्विभाषी प्लेसहोल्डर विवरण दिया गया है।</p>
          </div>
        </div>
        <div className="facilities-grid">
          <article className="facility-card" data-reveal>
            <div className="facility-media"><img src="https://picsum.photos/seed/fac-icu/900/520" alt="ICU placeholder" width={900} height={520} loading="lazy" /></div>
            <h3>ICU</h3>
            <p data-lang="en">Advanced ICU care placeholder with monitoring, staff coordination and patient support.</p>
            <p data-lang="hi">मॉनिटरिंग, स्टाफ कोऑर्डिनेशन और पेशेंट सपोर्ट के साथ एडवांस्ड ICU केयर का प्लेसहोल्डर।</p>
          </article>
          <article className="facility-card" data-reveal>
            <div className="facility-media"><img src="https://picsum.photos/seed/fac-emergency/900/520" alt="Emergency placeholder" width={900} height={520} loading="lazy" /></div>
            <h3>24×7 Emergency</h3>
            <p data-lang="en">Rapid response and urgent assessment placeholder support.</p>
            <p data-lang="hi">तेज़ रिस्पॉन्स और अर्जेंट असेसमेंट के लिए प्लेसहोल्डर सपोर्ट।</p>
          </article>
          <article className="facility-card" data-reveal>
            <div className="facility-media"><img src="https://picsum.photos/seed/fac-diagnostics/900/520" alt="Diagnostics placeholder" width={900} height={520} loading="lazy" /></div>
            <h3>Diagnostics</h3>
            <p data-lang="en">Efficient testing and reporting placeholder workflows.</p>
            <p data-lang="hi">एफिशिएंट टेस्टिंग और रिपोर्टिंग वर्कफ़्लो के प्लेसहोल्डर।</p>
          </article>
          <article className="facility-card" data-reveal>
            <div className="facility-media"><img src="https://picsum.photos/seed/fac-room/900/520" alt="Patient room placeholder" width={900} height={520} loading="lazy" /></div>
            <h3>Patient Rooms</h3>
            <p data-lang="en">Comfort-oriented room experience placeholder content.</p>
            <p data-lang="hi">आराम-केंद्रित पेशेंट रूम अनुभव का प्लेसहोल्डर कंटेंट।</p>
          </article>
          <article className="facility-card" data-reveal>
            <div className="facility-media"><img src="https://picsum.photos/seed/fac-pharmacy/900/520" alt="Pharmacy placeholder" width={900} height={520} loading="lazy" /></div>
            <h3>Pharmacy</h3>
            <p data-lang="en">Integrated medicine support and availability placeholder messaging.</p>
            <p data-lang="hi">इंटीग्रेटेड मेडिसिन सपोर्ट और उपलब्धता का प्लेसहोल्डर मैसेजिंग।</p>
          </article>
        </div>
      </div>
    </section>
  );
}
