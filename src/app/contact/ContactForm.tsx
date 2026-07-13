'use client';

import { FormEvent, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

export default function ContactForm() {
  const { lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const btn = e.currentTarget.querySelector('button');
    if (btn) {
      btn.textContent = lang === 'hi' ? 'भेज दिया गया' : 'Submitted';
      (btn as HTMLButtonElement).disabled = true;
      setTimeout(() => {
        btn.textContent = lang === 'hi' ? 'पूछताछ भेजें' : 'Send Inquiry';
        (btn as HTMLButtonElement).disabled = false;
        e.currentTarget.reset();
        setSubmitted(false);
      }, 1800);
    }
  };

  return (
    <form className="contact-form" id="appointment-block" data-reveal onSubmit={handleSubmit}>
      <div className="lang-block">
        <h3 data-lang="en">Appointment & Contact Form</h3>
        <h3 data-lang="hi">अपॉइंटमेंट और कॉन्टैक्ट फॉर्म</h3>
      </div>
      <div className="form-row">
        <label>
          <span data-lang="en">Name</span><span data-lang="hi">नाम</span>
          <input type="text" name="name" placeholder={lang === 'hi' ? 'अपना नाम दर्ज करें' : 'Enter your name'} />
        </label>
        <label>
          <span data-lang="en">Phone</span><span data-lang="hi">फोन</span>
          <input type="tel" name="phone" placeholder={lang === 'hi' ? 'फोन नंबर दर्ज करें' : 'Enter phone number'} />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span data-lang="en">Email</span><span data-lang="hi">ईमेल</span>
          <input type="email" name="email" placeholder={lang === 'hi' ? 'अपना ईमेल दर्ज करें' : 'Enter your email'} />
        </label>
        <label>
          <span data-lang="en">Department</span><span data-lang="hi">विभाग</span>
          <input type="text" name="department" placeholder={lang === 'hi' ? 'पसंदीदा विभाग' : 'Preferred department'} />
        </label>
      </div>
      <label>
        <span data-lang="en">Message</span><span data-lang="hi">संदेश</span>
        <textarea name="message" placeholder={lang === 'hi' ? 'अपनी पूछताछ या अपॉइंटमेंट अनुरोध लिखें' : 'Write your query or appointment request'} />
      </label>
      <button className="btn btn-primary" type="submit">
        <span data-lang="en">Send Inquiry</span>
        <span data-lang="hi">पूछताछ भेजें</span>
      </button>
    </form>
  );
}
