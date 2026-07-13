'use client';

import { useEffect, useRef } from 'react';

const testimonials = [
  {
    stars: '★★★★★',
    en: '"The staff made the process reassuring and organized from consultation to follow-up."',
    hi: '"स्टाफ ने कंसल्टेशन से फॉलो-अप तक पूरी प्रक्रिया को भरोसेमंद और व्यवस्थित बनाया।"',
    name: 'Placeholder Patient 01',
  },
  {
    stars: '★★★★★',
    en: '"Emergency handling felt quick, calm and professionally managed."',
    hi: '"इमरजेंसी हैंडलिंग तेज़, शांत और प्रोफेशनल लगी।"',
    name: 'Placeholder Patient 02',
  },
  {
    stars: '★★★★★',
    en: '"The specialists explained everything clearly and respectfully."',
    hi: '"स्पेशलिस्ट्स ने हर बात साफ और सम्मानपूर्वक समझाई।"',
    name: 'Placeholder Patient 03',
  },
];

export default function TestimonialCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

    let position = 0;
    let raf: number;

    const loop = () => {
      position += 0.35;
      if (position >= track.scrollWidth - track.clientWidth) position = 0;
      track.scrollLeft = position;
      raf = requestAnimationFrame(loop);
    };

    const onEnter = () => cancelAnimationFrame(raf);
    const onLeave = () => {
      cancelAnimationFrame(raf);
      loop();
    };

    track.addEventListener('mouseenter', onEnter);
    track.addEventListener('mouseleave', onLeave);
    loop();

    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener('mouseenter', onEnter);
      track.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="testimonial-track" id="testimonialTrack" ref={trackRef} data-reveal>
      {testimonials.map((t, i) => (
        <article className="testimonial-card" key={i}>
          <div className="stars">{t.stars}</div>
          <p data-lang="en">{t.en}</p>
          <p data-lang="hi">{t.hi}</p>
          <strong>{t.name}</strong>
        </article>
      ))}
    </div>
  );
}
