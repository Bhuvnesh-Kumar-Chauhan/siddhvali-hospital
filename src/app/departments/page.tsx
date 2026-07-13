import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Departments',
};

export default function DepartmentsPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Departments Page</span>
          <div className="lang-block">
            <h1 data-lang="en">Complete Department Overview</h1>
            <h1 data-lang="hi">विभागों का पूरा अवलोकन</h1>
            <p data-lang="en">Each department section includes description, treatments, why choose us, FAQ-style answers and a CTA, all in bilingual format.</p>
            <p data-lang="hi">हर विभाग सेक्शन में विवरण, उपचार, क्यों चुनें, FAQ-स्टाइल उत्तर और CTA द्विभाषी फॉर्मेट में दिया गया है।</p>
          </div>
        </div>
        <div className="departments-grid">
          <article className="department-detail" data-reveal>
            <span className="eyebrow">General Surgery</span>
            <div className="department-media"><img src="https://picsum.photos/seed/dep-surgery/900/500" alt="General surgery placeholder" width={900} height={500} loading="lazy" /></div>
            <p data-lang="en">Placeholder detailed content around surgical evaluation, planned procedures, perioperative safety and recovery support.</p>
            <p data-lang="hi">सर्जिकल इवैल्यूएशन, नियोजित प्रक्रियाएँ, पेरीऑपरेटिव सेफ्टी और रिकवरी सपोर्ट से जुड़ा प्लेसहोल्डर कंटेंट।</p>
            <div className="bullet-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <span data-lang="en"><strong>Treatments Offered:</strong> Placeholder surgeries, consultations and post-surgery support.</span>
              <span data-lang="hi"><strong>उपचार:</strong> प्लेसहोल्डर सर्जरी, परामर्श और पोस्ट-सर्जरी सपोर्ट।</span>
            </div>
            <div className="bullet-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <span data-lang="en"><strong>Why Choose Us:</strong> Specialist-led planning and patient communication.</span>
              <span data-lang="hi"><strong>क्यों चुनें:</strong> विशेषज्ञ-नेतृत्व योजना और स्पष्ट पेशेंट कम्युनिकेशन।</span>
            </div>
            <Link className="btn btn-primary" href="/contact#appointment-block">Book Consultation</Link>
          </article>
          <article className="department-detail" data-reveal>
            <span className="eyebrow">General Medicine</span>
            <div className="department-media"><img src="https://picsum.photos/seed/dep-medicine/900/500" alt="General medicine placeholder" width={900} height={500} loading="lazy" /></div>
            <p data-lang="en">Placeholder content for physician-led diagnosis, preventive care, review and long-term management.</p>
            <p data-lang="hi">फिजिशियन-नेतृत्व वाले डायग्नोसिस, प्रिवेंटिव केयर, रिव्यू और लॉन्ग-टर्म मैनेजमेंट का प्लेसहोल्डर कंटेंट।</p>
            <div className="bullet-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <span data-lang="en"><strong>Treatments Offered:</strong> Chronic care, general consultation and health review placeholders.</span>
              <span data-lang="hi"><strong>उपचार:</strong> क्रॉनिक केयर, जनरल कंसल्टेशन और हेल्थ रिव्यू के प्लेसहोल्डर।</span>
            </div>
            <div className="bullet-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <span data-lang="en"><strong>FAQ:</strong> Appointment timing, tests and follow-up guidance placeholders.</span>
              <span data-lang="hi"><strong>FAQ:</strong> अपॉइंटमेंट टाइमिंग, टेस्ट और फॉलो-अप गाइडेंस के प्लेसहोल्डर।</span>
            </div>
            <Link className="btn btn-primary" href="/contact#appointment-block">Book Consultation</Link>
          </article>
          <article className="department-detail" data-reveal>
            <span className="eyebrow">Obstetrics & Gynecology</span>
            <div className="department-media"><img src="https://picsum.photos/seed/dep-obs/900/500" alt="Obs and gynecology placeholder" width={900} height={500} loading="lazy" /></div>
            <p data-lang="en">Placeholder content for women&apos;s wellness, routine gynecology and maternity support.</p>
            <p data-lang="hi">महिला स्वास्थ्य, रूटीन गायनेकोलॉजी और मैटरनिटी सपोर्ट का प्लेसहोल्डर कंटेंट।</p>
            <div className="bullet-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <span data-lang="en"><strong>Why Choose Us:</strong> Privacy, empathy and specialist supervision.</span>
              <span data-lang="hi"><strong>क्यों चुनें:</strong> प्राइवेसी, संवेदनशीलता और विशेषज्ञ निगरानी।</span>
            </div>
            <Link className="btn btn-primary" href="/contact#appointment-block">Book Consultation</Link>
          </article>
          <article className="department-detail" data-reveal>
            <span className="eyebrow">Urology</span>
            <div className="department-media"><img src="https://picsum.photos/seed/dep-urology/900/500" alt="Urology placeholder" width={900} height={500} loading="lazy" /></div>
            <p data-lang="en">Placeholder content for diagnostic support, specialist review and privacy-focused treatment planning.</p>
            <p data-lang="hi">डायग्नोस्टिक सपोर्ट, विशेषज्ञ समीक्षा और प्राइवेसी-फोकस्ड ट्रीटमेंट प्लानिंग का प्लेसहोल्डर कंटेंट।</p>
            <div className="bullet-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <span data-lang="en"><strong>Treatments Offered:</strong> Stone care, urinary evaluation and procedure support placeholders.</span>
              <span data-lang="hi"><strong>उपचार:</strong> स्टोन केयर, यूरिनरी इवैल्यूएशन और प्रोसीजर सपोर्ट के प्लेसहोल्डर।</span>
            </div>
            <Link className="btn btn-primary" href="/contact#appointment-block">Book Consultation</Link>
          </article>
          <article className="department-detail" data-reveal>
            <span className="eyebrow">Dental Care</span>
            <div className="department-media"><img src="https://picsum.photos/seed/dep-dental/900/500" alt="Dental care placeholder" width={900} height={500} loading="lazy" /></div>
            <p data-lang="en">Placeholder content for preventive, restorative and smile-focused dental support.</p>
            <p data-lang="hi">प्रिवेंटिव, रेस्टोरेटिव और स्माइल-फोकस्ड डेंटल सपोर्ट का प्लेसहोल्डर कंटेंट।</p>
            <div className="bullet-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              <span data-lang="en"><strong>FAQ:</strong> Oral hygiene visits, treatment duration and comfort guidance placeholders.</span>
              <span data-lang="hi"><strong>FAQ:</strong> ओरल हाइजीन विज़िट, ट्रीटमेंट अवधि और आराम से जुड़ी जानकारी के प्लेसहोल्डर।</span>
            </div>
            <Link className="btn btn-primary" href="/contact#appointment-block">Book Consultation</Link>
          </article>
        </div>
      </div>
    </section>
  );
}
