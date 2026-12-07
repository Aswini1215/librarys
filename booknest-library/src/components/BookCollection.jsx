import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  BookOpen,
  Star,
  X,
  MapPin,
  Hash,
  Calendar,
  FileText,
  CheckCircle2,
  AlertCircle,
  Bookmark,
} from 'lucide-react';
import { BOOKS_DATA, CATEGORIES_DATA } from '../data/libraryData';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

export default function BookCollection({
  selectedCategory = 'All',
  onCategoryChange,
  searchInputRef,
  maxItems,
  memberUser,
}) {
  const [books, setBooks] = useState(BOOKS_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');
  const [activeBook, setActiveBook] = useState(null);
  const [reservedIds, setReservedIds] = useState([]);
  const [reserveForm, setReserveForm] = useState({ name: '', email: '' });
  const [reserving, setReserving] = useState(false);
  const [reserveFeedback, setReserveFeedback] = useState('');
  const [reserveError, setReserveError] = useState('');

  useEffect(() => {
    if (memberUser) {
      setReserveForm({
        name: memberUser.name || '',
        email: memberUser.email || '',
      });
    }
  }, [memberUser]);

  useEffect(() => {
    let active = true;
    async function loadBooks() {
      if (!isSupabaseConfigured || !supabase) return;
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('id', { ascending: true });

      if (active && !error && Array.isArray(data) && data.length > 0) {
        setBooks(data);
      }
    }
    loadBooks();
    return () => {
      active = false;
    };
  }, []);

  const categoryOptions = ['All', ...CATEGORIES_DATA.map((c) => c.name)];

  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      const matchesCategory =
        selectedCategory === 'All' || book.category === selectedCategory;
      const matchesAvailability =
        availabilityFilter === 'All' || book.status === availabilityFilter;
      const matchesQuery =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query);
      return matchesCategory && matchesAvailability && matchesQuery;
    });
  }, [books, searchQuery, selectedCategory, availabilityFilter]);

  const displayedBooks = maxItems ? filteredBooks.slice(0, maxItems) : filteredBooks;

  const getStatusClass = (status) => {
    if (status === 'Available') return 'available';
    if (status === 'Checked Out') return 'checked-out';
    return 'reference';
  };

  const handleOpenBook = (book) => {
    setActiveBook(book);
    setReserveFeedback('');
    setReserveError('');
    if (memberUser) {
      setReserveForm({
        name: memberUser.name || '',
        email: memberUser.email || '',
      });
    }
  };

  const handleReserveSubmit = async (e) => {
    e.preventDefault();
    if (!activeBook) return;
    setReserving(true);
    setReserveFeedback('');
    setReserveError('');

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('book_reservations').insert([
          {
            book_id: typeof activeBook.id === 'number' ? activeBook.id : null,
            book_title: activeBook.title,
            reader_name: reserveForm.name.trim(),
            reader_email: reserveForm.email.trim(),
          },
        ]);
        if (error) throw error;
      }

      setReservedIds((prev) =>
        prev.includes(activeBook.id) ? prev : [...prev, activeBook.id]
      );
      setReserveFeedback(
        `Reservation placed for "${activeBook.title}". Our desk will hold it for pickup.`
      );
    } catch (err) {
      setReserveError(
        err?.message || 'Could not place reservation. Ensure schema.sql has been applied.'
      );
    } finally {
      setReserving(false);
    }
  };

  return (
    <section id="books" className="section books-section">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="section-eyebrow">
            <BookOpen size={14} /> Curated Catalog
          </span>
          <h2 className="section-title">Featured Book Collection</h2>
          <p className="section-subtitle">
            Search our collection by book title or author, filter across disciplines, and reserve
            volumes directly with our library desk.
          </p>
          <div className="gold-divider" />
        </div>

        <div className="books-toolbar" data-reveal>
          <div className="search-input-wrap">
            <Search size={18} />
            <input
              ref={searchInputRef}
              type="text"
              className="search-input"
              placeholder="Search books by title or author (e.g. Eleanor Vance, Cosmos)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search books by title or author"
            />
          </div>

          <div className="filter-controls">
            <select
              className="filter-select"
              value={selectedCategory}
              onChange={(e) => onCategoryChange?.(e.target.value)}
              aria-label="Filter by book category"
            >
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Categories' : cat}
                </option>
              ))}
            </select>

            <select
              className="filter-select"
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              aria-label="Filter by availability status"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Checked Out">Checked Out</option>
              <option value="Reference Only">Reference Only</option>
            </select>
          </div>
        </div>

        <div className="category-pills" role="tablist" aria-label="Quick category filter">
          {categoryOptions.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => onCategoryChange?.(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {displayedBooks.length === 0 ? (
          <div className="empty-books-state">
            <h3 style={{ marginBottom: '0.5rem' }}>No matching volumes found</h3>
            <p style={{ color: 'var(--muted)', marginBottom: '1.25rem' }}>
              Try clearing your search term or switching back to all categories.
            </p>
            <button
              type="button"
              className="btn btn-navy"
              onClick={() => {
                setSearchQuery('');
                setAvailabilityFilter('All');
                onCategoryChange?.('All');
              }}
            >
              Reset Catalog Filters
            </button>
          </div>
        ) : (
          <div className="books-grid">
            {displayedBooks.map((book) => {
              const isReserved = reservedIds.includes(book.id);
              return (
                <article key={book.id} className="book-card">
                  <div className="book-cover-wrap">
                    <img
                      src={book.cover}
                      alt={`${book.title} cover`}
                      className="book-cover-img"
                      loading="lazy"
                    />
                    <span className="book-category-tag">{book.category}</span>
                    <span className={`book-status-badge ${getStatusClass(book.status)}`}>
                      {isReserved ? 'Reserved' : book.status}
                    </span>
                  </div>

                  <div className="book-body">
                    <h3 className="book-title">{book.title}</h3>
                    <p className="book-author">by {book.author}</p>
                    <p className="book-desc">{book.description}</p>

                    <div className="book-footer">
                      <span className="book-rating">
                        <Star size={15} fill="currentColor" /> {book.rating}
                      </span>
                      <button
                        type="button"
                        className="btn btn-navy"
                        style={{ padding: '0.55rem 1.15rem', fontSize: '0.84rem' }}
                        onClick={() => handleOpenBook(book)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {activeBook && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Details for ${activeBook.title}`}
          onClick={() => setActiveBook(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close book details"
              onClick={() => setActiveBook(null)}
            >
              <X size={18} />
            </button>

            <div className="book-modal-grid">
              <img
                src={activeBook.cover}
                alt={activeBook.title}
                className="book-modal-cover"
              />
              <div className="book-modal-info">
                <span
                  className="section-eyebrow"
                  style={{ marginBottom: '0.65rem', fontSize: '0.72rem' }}
                >
                  {activeBook.category}
                </span>
                <h3 style={{ fontSize: '1.65rem', marginBottom: '0.25rem' }}>
                  {activeBook.title}
                </h3>
                <p style={{ color: 'var(--royal-blue)', fontWeight: 500, marginBottom: '0.9rem' }}>
                  Author: {activeBook.author}
                </p>
                <p style={{ fontSize: '0.92rem', color: 'var(--muted)' }}>
                  {activeBook.description}
                </p>

                <div className="book-modal-meta">
                  <div>
                    <Calendar size={14} style={{ display: 'inline', marginRight: 6 }} />
                    <strong>Published:</strong> {activeBook.year}
                  </div>
                  <div>
                    <FileText size={14} style={{ display: 'inline', marginRight: 6 }} />
                    <strong>Pages:</strong> {activeBook.pages}
                  </div>
                  <div>
                    <MapPin size={14} style={{ display: 'inline', marginRight: 6 }} />
                    <strong>Shelf:</strong> {activeBook.shelf}
                  </div>
                  <div>
                    <Hash size={14} style={{ display: 'inline', marginRight: 6 }} />
                    <strong>ISBN:</strong> {activeBook.isbn}
                  </div>
                </div>

                <form onSubmit={handleReserveSubmit} style={{ display: 'grid', gap: '0.7rem' }}>
                  <div className="contact-form-grid" style={{ gap: '0.65rem' }}>
                    <input
                      type="text"
                      required
                      className="form-control"
                      placeholder="Your full name"
                      value={reserveForm.name}
                      onChange={(e) =>
                        setReserveForm({ ...reserveForm, name: e.target.value })
                      }
                    />
                    <input
                      type="email"
                      required
                      className="form-control"
                      placeholder="Your email"
                      value={reserveForm.email}
                      onChange={(e) =>
                        setReserveForm({ ...reserveForm, email: e.target.value })
                      }
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-gold"
                    disabled={reserving || reservedIds.includes(activeBook.id)}
                  >
                    {reservedIds.includes(activeBook.id) ? (
                      <>
                        <CheckCircle2 size={17} /> Hold Placed
                      </>
                    ) : (
                      <>
                        <Bookmark size={17} />{' '}
                        {reserving ? 'Submitting Hold...' : 'Reserve This Book'}
                      </>
                    )}
                  </button>
                </form>

                {reserveFeedback && (
                  <div className="form-success-banner">
                    <CheckCircle2 size={18} />
                    <span>{reserveFeedback}</span>
                  </div>
                )}

                {reserveError && (
                  <div className="form-error-banner">
                    <AlertCircle size={18} />
                    <span>{reserveError}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
