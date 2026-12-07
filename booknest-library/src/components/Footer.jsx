import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
} from 'lucide-react';
import { LIBRARY_CONTACT } from '../data/libraryData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              src="/images/booknest-logo.png"
              alt="BOOKNEST Library Logo"
              className="footer-logo"
            />
            <p className="footer-tagline">Where Knowledge Meets Imagination</p>
            <p className="footer-desc">
              An inspiring academic and community sanctuary dedicated to lifelong learning, rare
              scholarship, and thoughtful reading.
            </p>
            <div className="social-row">
              <a href="#contact" className="social-btn" aria-label="Facebook">
                <Facebook size={17} />
              </a>
              <a href="#contact" className="social-btn" aria-label="Instagram">
                <Instagram size={17} />
              </a>
              <a href="#contact" className="social-btn" aria-label="Twitter">
                <Twitter size={17} />
              </a>
              <a href="#contact" className="social-btn" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/books">Books Collection</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/admin">Admin Panel</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Library Information</h4>
            <ul className="footer-info-list">
              <li>
                <Clock size={16} />
                <span>{LIBRARY_CONTACT.hoursWeekday}</span>
              </li>
              <li>
                <Clock size={16} />
                <span>{LIBRARY_CONTACT.hoursWeekend}</span>
              </li>
              <li>
                <span>• Quiet Study Halls &amp; Digital Archive</span>
              </li>
              <li>
                <span>• Student, Standard &amp; Premium Tiers</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact Details</h4>
            <ul className="footer-info-list">
              <li>
                <MapPin size={16} />
                <span>{LIBRARY_CONTACT.address}</span>
              </li>
              <li>
                <Phone size={16} />
                <span>{LIBRARY_CONTACT.phone}</span>
              </li>
              <li>
                <Mail size={16} />
                <span>{LIBRARY_CONTACT.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} BOOKNEST Library. All rights reserved.</p>
          <p className="footer-slogan">BOOKNEST LIBRARY – READ TODAY, LEAD TOMORROW.</p>
        </div>
      </div>
    </footer>
  );
}
