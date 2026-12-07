import React, { useEffect } from 'react';
import Contact from '../components/Contact';
import Membership from '../components/Membership';

export default function ContactUs() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--gold-light)' }}>
            Reader &amp; Member Desk
          </span>
          <h1>Contact BOOKNEST Library</h1>
          <p>
            Connect with our librarians for book reservations, academic research guidance, group
            study room bookings, and membership inquiries.
          </p>
        </div>
      </section>

      <Contact />
      <Membership />
    </main>
  );
}
