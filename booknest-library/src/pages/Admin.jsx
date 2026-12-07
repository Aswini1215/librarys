import React, { useState, useEffect, useCallback } from 'react';
import {
  Shield,
  BookOpen,
  MessageSquare,
  Crown,
  Bookmark,
  Users,
  Plus,
  Trash2,
  RefreshCw,
  LogIn,
  CheckCircle2,
  AlertCircle,
  Lock,
  KeyRound,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { CATEGORIES_DATA } from '../data/libraryData';

const TABS = [
  { id: 'books', label: 'Books Catalog', icon: BookOpen },
  { id: 'contacts', label: 'Contact Inquiries', icon: MessageSquare },
  { id: 'memberships', label: 'Membership Applications', icon: Crown },
  { id: 'reservations', label: 'Book Reservations', icon: Bookmark },
  { id: 'members', label: 'Registered Readers', icon: Users },
];

const INITIAL_BOOK_FORM = {
  title: '',
  author: '',
  category: 'Fiction',
  status: 'Available',
  rating: '4.8',
  year: new Date().getFullYear(),
  pages: 320,
  shelf: 'Wing A • Shelf 01',
  isbn: '',
  cover:
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80',
  description: '',
};

const DEFAULT_ADMIN_ID = 'admin@booknestlibrary.org';
const DEFAULT_ADMIN_PW = 'Booknest@2026';

export default function Admin({ memberUser, onLoginSuccess }) {
  const [activeTab, setActiveTab] = useState('books');
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);
  const [loadingData, setLoadingData] = useState(false);
  const [banner, setBanner] = useState({ type: '', text: '' });

  const [authForm, setAuthForm] = useState({ email: '', password: '' });
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [books, setBooks] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [profiles, setProfiles] = useState([]);

  const [newBook, setNewBook] = useState(INITIAL_BOOK_FORM);
  const [savingBook, setSavingBook] = useState(false);

  const checkAdminRole = useCallback(async () => {
    setCheckingRole(true);
    try {
      if (!isSupabaseConfigured || !supabase) {
        setIsAdmin(false);
        return;
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setIsAdmin(false);
        return;
      }

      const { data, error } = await supabase
        .from('member_profiles')
        .select('is_admin')
        .eq('id', user.id)
        .maybeSingle();

      if (!error && data?.is_admin) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
    } finally {
      setCheckingRole(false);
    }
  }, []);

  const loadAllAdminData = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase || !isAdmin) return;
    setLoadingData(true);
    setBanner({ type: '', text: '' });

    try {
      const [booksRes, contactsRes, membershipsRes, reservationsRes, profilesRes] =
        await Promise.all([
          supabase.from('books').select('*').order('id', { ascending: false }),
          supabase.from('contact_messages').select('*').order('created_at', { ascending: false }),
          supabase
            .from('membership_applications')
            .select('*')
            .order('created_at', { ascending: false }),
          supabase.from('book_reservations').select('*').order('created_at', { ascending: false }),
          supabase.from('member_profiles').select('*').order('created_at', { ascending: false }),
        ]);

      if (booksRes.error) throw booksRes.error;
      if (contactsRes.error) throw contactsRes.error;
      if (membershipsRes.error) throw membershipsRes.error;
      if (reservationsRes.error) throw reservationsRes.error;
      if (profilesRes.error) throw profilesRes.error;

      setBooks(booksRes.data || []);
      setContacts(contactsRes.data || []);
      setMemberships(membershipsRes.data || []);
      setReservations(reservationsRes.data || []);
      setProfiles(profilesRes.data || []);
    } catch (err) {
      setBanner({
        type: 'error',
        text: err?.message || 'Failed to load Supabase admin records.',
      });
    } finally {
      setLoadingData(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    checkAdminRole();
  }, [checkAdminRole, memberUser]);

  useEffect(() => {
    if (isAdmin) {
      loadAllAdminData();
    }
  }, [isAdmin, loadAllAdminData]);

  const handleAdminSignIn = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthSubmitting(true);
    setBanner({ type: '', text: '' });

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: authForm.email.trim(),
        password: authForm.password,
      });
      if (error) throw error;

      const resolvedName =
        data.user?.user_metadata?.full_name || authForm.email.split('@')[0] || 'Admin';
      onLoginSuccess?.({ name: resolvedName, email: data.user?.email, id: data.user?.id });
      await checkAdminRole();
    } catch (err) {
      const msg = err?.message || 'Sign in failed.';
      setBanner({
        type: 'error',
        text: msg.toLowerCase().includes('invalid login')
          ? 'Invalid credentials or schema.sql has not been executed yet in your Supabase SQL Editor.'
          : msg,
      });
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleFillDefaultAdmin = () => {
    setAuthForm({
      email: DEFAULT_ADMIN_ID,
      password: DEFAULT_ADMIN_PW,
    });
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSavingBook(true);
    setBanner({ type: '', text: '' });

    try {
      const payload = {
        ...newBook,
        year: Number(newBook.year) || 2024,
        pages: Number(newBook.pages) || 300,
      };
      const { data, error } = await supabase.from('books').insert([payload]).select().single();
      if (error) throw error;

      setBooks((prev) => [data, ...prev]);
      setNewBook(INITIAL_BOOK_FORM);
      setBanner({ type: 'success', text: `Added "${data.title}" to the live catalog.` });
    } catch (err) {
      setBanner({ type: 'error', text: err?.message || 'Could not add book.' });
    } finally {
      setSavingBook(false);
    }
  };

  const handleUpdateRecord = async (table, id, patch, setter) => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from(table)
      .update(patch)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      setBanner({ type: 'error', text: error.message });
      return;
    }

    setter((prev) => prev.map((row) => (row.id === id ? data : row)));
    setBanner({ type: 'success', text: 'Record updated in Supabase.' });
  };

  const handleDeleteRecord = async (table, id, setter) => {
    if (!supabase) return;
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) {
      setBanner({ type: 'error', text: error.message });
      return;
    }
    setter((prev) => prev.filter((row) => row.id !== id));
    setBanner({ type: 'success', text: 'Record removed from Supabase.' });
  };

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--gold-light)' }}>
            <Shield size={14} /> Operations &amp; Database
          </span>
          <h1>BOOKNEST Admin Panel</h1>
          <p>
            Manage books catalog, contact inquiries, membership applications, book reservations,
            and registered reader profiles connected to Supabase.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '3rem' }}>
        <div className="container">
          {checkingRole ? (
            <div className="admin-gate-card">
              <p>Verifying BOOKNEST admin session...</p>
            </div>
          ) : !memberUser ? (
            <div className="admin-gate-card" style={{ maxWidth: 540 }}>
              <div className="feature-icon" style={{ marginBottom: '1rem' }}>
                <Lock size={26} />
              </div>
              <h2 style={{ fontSize: '1.85rem', marginBottom: '0.5rem' }}>Admin Sign In</h2>
              <p style={{ color: 'var(--muted)', marginBottom: '1.25rem' }}>
                Sign in with your BOOKNEST administrator credentials seeded by{' '}
                <code>supabase/schema.sql</code>.
              </p>

              <div className="admin-credentials-box">
                <div className="admin-credentials-row">
                  <KeyRound size={16} />
                  <span>
                    <strong>Admin User ID:</strong> <code>{DEFAULT_ADMIN_ID}</code>
                  </span>
                </div>
                <div className="admin-credentials-row">
                  <Lock size={16} />
                  <span>
                    <strong>Password:</strong> <code>{DEFAULT_ADMIN_PW}</code>
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-outline-navy"
                  style={{ padding: '0.45rem 1rem', fontSize: '0.8rem', marginTop: '0.4rem' }}
                  onClick={handleFillDefaultAdmin}
                >
                  Fill Admin Credentials
                </button>
              </div>

              <form onSubmit={handleAdminSignIn} style={{ display: 'grid', gap: '1rem' }}>
                <div className="form-group">
                  <label htmlFor="admin-email">Admin User ID (Email)</label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    className="form-control"
                    placeholder={DEFAULT_ADMIN_ID}
                    value={authForm.email}
                    onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="admin-password">Password</label>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    className="form-control"
                    placeholder="Enter admin password"
                    value={authForm.password}
                    onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-gold" disabled={authSubmitting}>
                  <LogIn size={17} /> {authSubmitting ? 'Signing In...' : 'Sign In to Admin Panel'}
                </button>
              </form>

              {banner.text && (
                <div className="form-error-banner" style={{ marginTop: '1rem' }}>
                  <AlertCircle size={18} />
                  <span>{banner.text}</span>
                </div>
              )}
            </div>
          ) : !isAdmin ? (
            <div className="admin-gate-card" style={{ maxWidth: 680 }}>
              <div className="feature-icon" style={{ marginBottom: '1rem' }}>
                <Shield size={26} />
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                Admin Role Required
              </h2>
              <p style={{ color: 'var(--muted)', marginBottom: '1.25rem' }}>
                You are signed in as <strong>{memberUser.email}</strong>, which does not have
                admin privileges yet. Run <code>supabase/schema.sql</code> in Supabase SQL Editor,
                or promote this account with:
              </p>

              <pre className="admin-sql-snippet">
{`UPDATE public.member_profiles
SET is_admin = TRUE
WHERE email = '${memberUser.email}';`}
              </pre>

              <button
                type="button"
                className="btn btn-gold"
                style={{ marginTop: '1.25rem' }}
                onClick={checkAdminRole}
              >
                <RefreshCw size={16} /> Re-check Admin Access
              </button>
            </div>
          ) : (
            <>
              <div className="admin-kpi-grid">
                <div className="admin-kpi-card">
                  <span>Catalog Books</span>
                  <strong>{books.length}</strong>
                </div>
                <div className="admin-kpi-card">
                  <span>Contact Inquiries</span>
                  <strong>{contacts.length}</strong>
                </div>
                <div className="admin-kpi-card">
                  <span>Membership Requests</span>
                  <strong>{memberships.length}</strong>
                </div>
                <div className="admin-kpi-card">
                  <span>Book Reservations</span>
                  <strong>{reservations.length}</strong>
                </div>
                <div className="admin-kpi-card">
                  <span>Registered Readers</span>
                  <strong>{profiles.length}</strong>
                </div>
              </div>

              <div className="admin-toolbar">
                <div className="admin-tabs">
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        className={`admin-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                      >
                        <Icon size={16} />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="btn btn-navy"
                  style={{ padding: '0.6rem 1.15rem', fontSize: '0.85rem' }}
                  onClick={loadAllAdminData}
                  disabled={loadingData}
                >
                  <RefreshCw size={15} /> {loadingData ? 'Refreshing...' : 'Refresh Data'}
                </button>
              </div>

              {banner.text && (
                <div
                  className={
                    banner.type === 'error' ? 'form-error-banner' : 'form-success-banner'
                  }
                  style={{ marginBottom: '1.5rem' }}
                >
                  {banner.type === 'error' ? (
                    <AlertCircle size={18} />
                  ) : (
                    <CheckCircle2 size={18} />
                  )}
                  <span>{banner.text}</span>
                </div>
              )}

              {activeTab === 'books' && (
                <div style={{ display: 'grid', gap: '2rem' }}>
                  <div className="contact-form-card">
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>
                      <Plus size={18} style={{ display: 'inline', marginRight: 6 }} />
                      Add New Book to Catalog
                    </h3>
                    <form onSubmit={handleAddBook} className="contact-form-grid">
                      <div className="form-group">
                        <label htmlFor="book-title">Book Title</label>
                        <input
                          id="book-title"
                          type="text"
                          required
                          className="form-control"
                          value={newBook.title}
                          onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="book-author">Author Name</label>
                        <input
                          id="book-author"
                          type="text"
                          required
                          className="form-control"
                          value={newBook.author}
                          onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="book-category">Category</label>
                        <select
                          id="book-category"
                          className="form-control"
                          value={newBook.category}
                          onChange={(e) => setNewBook({ ...newBook, category: e.target.value })}
                        >
                          {CATEGORIES_DATA.map((cat) => (
                            <option key={cat.id} value={cat.name}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="book-status">Availability Status</label>
                        <select
                          id="book-status"
                          className="form-control"
                          value={newBook.status}
                          onChange={(e) => setNewBook({ ...newBook, status: e.target.value })}
                        >
                          <option value="Available">Available</option>
                          <option value="Checked Out">Checked Out</option>
                          <option value="Reference Only">Reference Only</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="book-isbn">ISBN</label>
                        <input
                          id="book-isbn"
                          type="text"
                          required
                          placeholder="978-0-00000-000-0"
                          className="form-control"
                          value={newBook.isbn}
                          onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="book-shelf">Shelf Location</label>
                        <input
                          id="book-shelf"
                          type="text"
                          required
                          className="form-control"
                          value={newBook.shelf}
                          onChange={(e) => setNewBook({ ...newBook, shelf: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="book-year">Publication Year</label>
                        <input
                          id="book-year"
                          type="number"
                          className="form-control"
                          value={newBook.year}
                          onChange={(e) => setNewBook({ ...newBook, year: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="book-pages">Pages</label>
                        <input
                          id="book-pages"
                          type="number"
                          className="form-control"
                          value={newBook.pages}
                          onChange={(e) => setNewBook({ ...newBook, pages: e.target.value })}
                        />
                      </div>
                      <div className="form-group full">
                        <label htmlFor="book-cover">Cover Image URL</label>
                        <input
                          id="book-cover"
                          type="url"
                          required
                          className="form-control"
                          value={newBook.cover}
                          onChange={(e) => setNewBook({ ...newBook, cover: e.target.value })}
                        />
                      </div>
                      <div className="form-group full">
                        <label htmlFor="book-desc">Description</label>
                        <textarea
                          id="book-desc"
                          rows={2}
                          required
                          className="form-control"
                          value={newBook.description}
                          onChange={(e) =>
                            setNewBook({ ...newBook, description: e.target.value })
                          }
                        />
                      </div>
                      <div className="form-group full">
                        <button type="submit" className="btn btn-gold" disabled={savingBook}>
                          <Plus size={17} /> {savingBook ? 'Saving Book...' : 'Add Book to Catalog'}
                        </button>
                      </div>
                    </form>
                  </div>

                  <div className="admin-table-card">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Title &amp; Author</th>
                          <th>Category</th>
                          <th>Shelf &amp; ISBN</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {books.map((book) => (
                          <tr key={book.id}>
                            <td>
                              <strong>{book.title}</strong>
                              <div className="admin-subtext">{book.author}</div>
                            </td>
                            <td>{book.category}</td>
                            <td>
                              <div>{book.shelf}</div>
                              <div className="admin-subtext">{book.isbn}</div>
                            </td>
                            <td>
                              <select
                                className="filter-select"
                                value={book.status}
                                onChange={(e) =>
                                  handleUpdateRecord(
                                    'books',
                                    book.id,
                                    { status: e.target.value },
                                    setBooks
                                  )
                                }
                              >
                                <option value="Available">Available</option>
                                <option value="Checked Out">Checked Out</option>
                                <option value="Reference Only">Reference Only</option>
                              </select>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="admin-delete-btn"
                                onClick={() => handleDeleteRecord('books', book.id, setBooks)}
                                aria-label={`Delete ${book.title}`}
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'contacts' && (
                <div className="admin-table-card">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Sender</th>
                        <th>Subject &amp; Message</th>
                        <th>Submitted</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contacts.length === 0 ? (
                        <tr>
                          <td colSpan={5} style={{ textAlign: 'center', padding: '2rem' }}>
                            No contact inquiries yet.
                          </td>
                        </tr>
                      ) : (
                        contacts.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <strong>{item.full_name}</strong>
                              <div className="admin-subtext">{item.email}</div>
                              <div className="admin-subtext">{item.phone}</div>
                            </td>
                            <td>
                              <strong>{item.subject}</strong>
                              <div className="admin-subtext">{item.message}</div>
                            </td>
                            <td>{new Date(item.created_at).toLocaleDateString()}</td>
                            <td>
                              <select
                                className="filter-select"
                                value={item.status}
                                onChange={(e) =>
                                  handleUpdateRecord(
                                    'contact_messages',
                                    item.id,
                                    { status: e.target.value },
                                    setContacts
                                  )
                                }
                              >
                                <option value="New">New</option>
                                <option value="In Review">In Review</option>
                                <option value="Resolved">Resolved</option>
                              </select>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="admin-delete-btn"
                                onClick={() =>
                                  handleDeleteRecord('contact_messages', item.id, setContacts)
                                }
                                aria-label="Delete inquiry"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'memberships' && (
                <div className="admin-table-card">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Applicant</th>
                        <th>Selected Plan</th>
                        <th>Applied</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {memberships.length === 0 ? (
                        <tr>
                          <td colSpan={5} style={{ textAlign: 'center', padding: '2rem' }}>
                            No membership applications yet.
                          </td>
                        </tr>
                      ) : (
                        memberships.map((app) => (
                          <tr key={app.id}>
                            <td>
                              <strong>{app.full_name}</strong>
                              <div className="admin-subtext">{app.email}</div>
                              <div className="admin-subtext">{app.phone}</div>
                            </td>
                            <td>
                              <strong>{app.plan_name}</strong>
                              <div className="admin-subtext">{app.plan_price}</div>
                            </td>
                            <td>{new Date(app.created_at).toLocaleDateString()}</td>
                            <td>
                              <select
                                className="filter-select"
                                value={app.status}
                                onChange={(e) =>
                                  handleUpdateRecord(
                                    'membership_applications',
                                    app.id,
                                    { status: e.target.value },
                                    setMemberships
                                  )
                                }
                              >
                                <option value="Pending">Pending</option>
                                <option value="Approved">Approved</option>
                                <option value="Rejected">Rejected</option>
                              </select>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="admin-delete-btn"
                                onClick={() =>
                                  handleDeleteRecord(
                                    'membership_applications',
                                    app.id,
                                    setMemberships
                                  )
                                }
                                aria-label="Delete application"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'reservations' && (
                <div className="admin-table-card">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Book Title</th>
                        <th>Reader</th>
                        <th>Requested</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reservations.length === 0 ? (
                        <tr>
                          <td colSpan={5} style={{ textAlign: 'center', padding: '2rem' }}>
                            No book reservations yet.
                          </td>
                        </tr>
                      ) : (
                        reservations.map((res) => (
                          <tr key={res.id}>
                            <td>
                              <strong>{res.book_title}</strong>
                            </td>
                            <td>
                              <strong>{res.reader_name}</strong>
                              <div className="admin-subtext">{res.reader_email}</div>
                            </td>
                            <td>{new Date(res.created_at).toLocaleDateString()}</td>
                            <td>
                              <select
                                className="filter-select"
                                value={res.status}
                                onChange={(e) =>
                                  handleUpdateRecord(
                                    'book_reservations',
                                    res.id,
                                    { status: e.target.value },
                                    setReservations
                                  )
                                }
                              >
                                <option value="Requested">Requested</option>
                                <option value="Ready for Pickup">Ready for Pickup</option>
                                <option value="Checked Out">Checked Out</option>
                                <option value="Returned">Returned</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="admin-delete-btn"
                                onClick={() =>
                                  handleDeleteRecord('book_reservations', res.id, setReservations)
                                }
                                aria-label="Delete reservation"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'members' && (
                <div className="admin-table-card">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Reader Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profiles.map((profile) => (
                        <tr key={profile.id}>
                          <td>
                            <strong>{profile.full_name}</strong>
                          </td>
                          <td>{profile.email}</td>
                          <td>
                            <button
                              type="button"
                              className={`btn ${
                                profile.is_admin ? 'btn-gold' : 'btn-outline-navy'
                              }`}
                              style={{ padding: '0.35rem 0.9rem', fontSize: '0.78rem' }}
                              onClick={() =>
                                handleUpdateRecord(
                                  'member_profiles',
                                  profile.id,
                                  { is_admin: !profile.is_admin },
                                  setProfiles
                                )
                              }
                            >
                              {profile.is_admin ? 'Admin' : 'Reader (Promote)'}
                            </button>
                          </td>
                          <td>{new Date(profile.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
