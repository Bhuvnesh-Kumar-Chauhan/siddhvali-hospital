import type { Metadata } from 'next';
import Link from 'next/link';

const doctors = [
  { name: 'Dr. Puneet Bansal', role: 'General Surgeon', img: 'https://picsum.photos/seed/docpage1/640/480', alt: 'Doctor placeholder 1' },
  { name: 'Dr. Shweta Bansal', role: 'Dental Surgeon', img: 'https://picsum.photos/seed/docpage2/640/480', alt: 'Doctor placeholder 2' },
  { name: 'Doctor 1', role: 'Department Placeholder', img: 'https://picsum.photos/seed/docpage3/640/480', alt: 'Doctor placeholder 3' },
  { name: 'Doctor 2', role: 'Department Placeholder', img: 'https://picsum.photos/seed/docpage4/640/480', alt: 'Doctor placeholder 4' },
  { name: 'Doctor 3', role: 'Department Placeholder', img: 'https://picsum.photos/seed/docpage5/640/480', alt: 'Doctor placeholder 5' },
  { name: 'Doctor 4', role: 'Department Placeholder', img: 'https://picsum.photos/seed/docpage6/640/480', alt: 'Doctor placeholder 6' },
  { name: 'Doctor 5', role: 'Department Placeholder', img: 'https://picsum.photos/seed/docpage7/640/480', alt: 'Doctor placeholder 7' },
  { name: 'Doctor 6', role: 'Department Placeholder', img: 'https://picsum.photos/seed/docpage8/640/480', alt: 'Doctor placeholder 8' },
  { name: 'Doctor 7', role: 'Department Placeholder', img: 'https://picsum.photos/seed/docpage9/640/480', alt: 'Doctor placeholder 9' },
  { name: 'Doctor 8', role: 'Department Placeholder', img: 'https://picsum.photos/seed/docpage10/640/480', alt: 'Doctor placeholder 10' },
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
              <span className="pill">Qualification Placeholder</span>
              <span className="pill">Experience Placeholder</span>
              <span className="pill">Specialty Placeholder</span>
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
