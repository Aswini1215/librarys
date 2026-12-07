import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  MessageSquare,
} from 'lucide-react';
import { LIBRARY_CONTACT } from '../data/libraryData';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitted(false);
    setErrorMsg('');

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('contact_messages').insert([
          {
            full_name: formData.fullName.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
          },
        ]);

        if (error) {
          throw error;
        }
      }

      setSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      setErrorMsg(
        err?.message ||
          'Could not submit message. Ensure Supabase tables from schema.sql are created.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="section-eyebrow">
            <MessageSquare size={14} /> Get In Touch
          </span>
          <h2 className="section-title">Contact BOOKNEST Library</h2>
          <p className="section-subtitle">
            Have a question about book reservations, study rooms, or memberships? Reach out to our
            librarians anytime.
          </p>
          <div className="gold-divider" />
        </div>

        <div className="contact-grid">
          <aside className="contact-info-card" data-reveal="left">
            <div>
              <h3>Visit Our Sanctuary</h3>
              <p className="contact-info-lead">
                Our reference desk and member services team welcome inquiries in person, by phone,
                or online.
              </p>

              <div className="contact-details-list">
                <div className="contact-detail-row">
                  <div className="contact-detail-icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <strong>Library Address</strong>
                    <span>{LIBRARY_CONTACT.address}</span>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <div className="contact-detail-icon">
                    <Phone size={20} />
                  </div>
                  <div>
                    <strong>Phone Number</strong>
                    <span>{LIBRARY_CONTACT.phone}</span>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <div className="contact-detail-icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <strong>Email Address</strong>
                    <span>{LIBRARY_CONTACT.email}</span>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <div className="contact-detail-icon">
                    <Clock size={20} />
                  </div>
                  <div>
                    <strong>Opening Hours</strong>
                    <span>
                      {LIBRARY_CONTACT.hoursWeekday}
                      <br />
                      {LIBRARY_CONTACT.hoursWeekend}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p
                style={{
                  fontSize: '0.82rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--gold)',
                  marginBottom: '0.75rem',
                  fontWeight: 600,
                }}
              >
                Follow BOOKNEST
              </p>
              <div className="social-row">
                <a href="#contact" className="social-btn" aria-label="Facebook">
                  <Facebook size={18} />
                </a>
                <a href="#contact" className="social-btn" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
                <a href="#contact" className="social-btn" aria-label="Twitter">
                  <Twitter size={18} />
                </a>
                <a href="#contact" className="social-btn" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </aside>

          <div className="contact-form-card" data-reveal="right">
            <h3 style={{ fontSize: '1.65rem', marginBottom: '0.4rem' }}>Send Us a Message</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>
              Fill out the inquiry form below and your message will be saved directly to the
              BOOKNEST Admin Desk.
            </p>

            <form onSubmit={handleSubmit} className="contact-form-grid">
              <div className="form-group">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="form-control"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  className="form-control"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  className="form-control"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  className="form-control"
                  placeholder="Membership, Book Request, Tour..."
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group full">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  className="form-control"
                  placeholder="How can BOOKNEST Library assist you?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div className="form-group full">
                <button
                  type="submit"
                  className="btn btn-gold"
                  style={{ width: '100%' }}
                  disabled={submitting}
                >
                  <Send size={17} /> {submitting ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </div>
            </form>

            {submitted && (
              <div className="form-success-banner">
                <CheckCircle2 size={18} />
                <span>
                  Thank you for contacting BOOKNEST Library! Your inquiry has been saved to our
                  admin database.
                </span>
              </div>
            )}

            {errorMsg && (
              <div className="form-error-banner">
                <AlertCircle size={18} />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
