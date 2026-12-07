import React, { useState } from 'react';
import { Check, Crown, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/libraryData';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

export default function Membership() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [applicant, setApplicant] = useState({ name: '', email: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [joinedMessage, setJoinedMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleJoinSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setJoinedMessage('');
    setErrorMsg('');

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('membership_applications').insert([
          {
            plan_id: selectedPlan.id,
            plan_name: selectedPlan.name,
            plan_price: `${selectedPlan.price} ${selectedPlan.period}`,
            full_name: applicant.name.trim(),
            email: applicant.email.trim(),
            phone: applicant.phone.trim(),
          },
        ]);

        if (error) {
          throw error;
        }
      }

      setJoinedMessage(
        `Thank you, ${applicant.name}! Your ${selectedPlan.name} application has been recorded in BOOKNEST.`
      );
      setTimeout(() => {
        setSelectedPlan(null);
        setJoinedMessage('');
        setApplicant({ name: '', email: '', phone: '' });
      }, 1500);
    } catch (err) {
      setErrorMsg(
        err?.message || 'Unable to submit membership application. Check Supabase schema.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="membership" className="section membership-section">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="section-eyebrow">
            <Crown size={14} /> Join the Community
          </span>
          <h2 className="section-title">Library Membership Plans</h2>
          <p className="section-subtitle">
            Choose a membership tailored to your reading journey—from dedicated students to avid
            scholars and families.
          </p>
          <div className="gold-divider" />
        </div>

        <div className="membership-grid">
          {MEMBERSHIP_PLANS.map((plan, idx) => (
            <article
              key={plan.id}
              className={`membership-card ${plan.featured ? 'featured' : ''}`}
              data-reveal
              style={{ transitionDelay: `${idx * 95}ms` }}
            >
              {plan.badge && <span className="membership-pill">{plan.badge}</span>}

              <h3 className="membership-tier">{plan.name}</h3>
              <div className="membership-price">
                <strong>{plan.price}</strong>
                <span>{plan.period}</span>
              </div>
              <p className="membership-desc">{plan.description}</p>

              <ul className="membership-benefits">
                {plan.benefits.map((benefit) => (
                  <li key={benefit}>
                    <Check size={17} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`btn ${plan.featured ? 'btn-gold' : 'btn-navy'}`}
                style={{ width: '100%' }}
                onClick={() => {
                  setErrorMsg('');
                  setJoinedMessage('');
                  setSelectedPlan(plan);
                }}
              >
                Join Now
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedPlan && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Join ${selectedPlan.name}`}
          onClick={() => setSelectedPlan(null)}
        >
          <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close membership modal"
              onClick={() => setSelectedPlan(null)}
            >
              <X size={18} />
            </button>

            <span className="section-eyebrow" style={{ marginBottom: '0.65rem' }}>
              {selectedPlan.price} {selectedPlan.period}
            </span>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '0.35rem' }}>
              Apply for {selectedPlan.name}
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginBottom: '1.35rem' }}>
              Complete your reader registration to submit your application to the BOOKNEST Admin
              Desk.
            </p>

            <form onSubmit={handleJoinSubmit} style={{ display: 'grid', gap: '1rem' }}>
              <div className="form-group">
                <label htmlFor="member-name">Full Name</label>
                <input
                  id="member-name"
                  type="text"
                  required
                  className="form-control"
                  placeholder="Your full name"
                  value={applicant.name}
                  onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="member-email">Email Address</label>
                <input
                  id="member-email"
                  type="email"
                  required
                  className="form-control"
                  placeholder="you@example.com"
                  value={applicant.email}
                  onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="member-phone">Phone Number</label>
                <input
                  id="member-phone"
                  type="tel"
                  required
                  className="form-control"
                  placeholder="+1 (555) 000-0000"
                  value={applicant.phone}
                  onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="btn btn-gold"
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Confirm Membership'}
              </button>

              {joinedMessage && (
                <div className="form-success-banner">
                  <CheckCircle2 size={18} />
                  <span>{joinedMessage}</span>
                </div>
              )}

              {errorMsg && (
                <div className="form-error-banner">
                  <AlertCircle size={18} />
                  <span>{errorMsg}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
