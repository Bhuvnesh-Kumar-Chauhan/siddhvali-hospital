import type { Metadata } from 'next';
import Link from 'next/link';

const doctors = [
  { name: 'Dr. Puneet Bansal', role: 'General Surgeon', img: '/dr-puneet-bansal.jpeg', alt: 'Dr. Puneet Bansal',qualification: 'MBBS, MS', experience: '+20 years', specialty: 'General Surgery' },
  { name: 'Dr. Shweta Bansal', role: 'Dental Surgeon', img: '/dr-shweta-bansal.jpeg', alt: 'Dr. Shweta Bansal', qualification: 'BDS', experience: '8 years', specialty: 'Dental Surgery' },
  { name: 'Visiting Doctor', role: 'General Physician', img: 'https://picsum.photos/seed/docpage3/640/480', alt: 'Visiting Doctor', qualification: 'MD', experience: '15 years', specialty: 'Internal Medicine' },
  { name: 'Visiting Doctor', role: 'Gynecologist', img: 'https://picsum.photos/seed/docpage4/640/480', alt: 'Visiting Doctor', qualification: 'MD', experience: '12 years', specialty: 'Obstetrics and Gynecology' },
];

export const metadata: Metadata = {
  title: 'Doctors',
};

export default function DoctorsPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Doctors Page</span>
          <div className="lang-block">
            <h1 data-lang="en">Dedicated Doctors Listing</h1>
            <h1 data-lang="hi">समर्पित डॉक्टर लिस्टिंग</h1>
            <p data-lang="en">Each doctor card includes image placeholder, qualification placeholder, experience placeholder and booking button.</p>
            <p data-lang="hi">हर डॉक्टर कार्ड में इमेज प्लेसहोल्डर, क्वालिफिकेशन प्लेसहोल्डर, एक्सपीरियंस प्लेसहोल्डर और बुकिंग बटन दिया गया है।</p>
          </div>
        </div>
        <div className="doctor-listing">
          {doctors.map((doc, i) => (
            <article className="doctor-card" key={i} data-reveal>
              <div className="doctor-photo"><img src={doc.img} alt={doc.alt} width={640} height={480} loading="lazy" /></div>
              <h3>{doc.name}</h3>
              <p>{doc.role}</p>
              <span className="pill">{doc.qualification}</span>
              <span className="pill">{doc.experience}</span>
              <span className="pill">{doc.specialty}</span>
              <div className="btn-group" style={{ marginTop: 'var(--space-4)' }}>
                <Link className="btn btn-primary" href="/contact#appointment-block">Book Appointment</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
