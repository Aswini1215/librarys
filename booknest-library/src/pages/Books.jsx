import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCollection from '../components/BookCollection';
import Categories from '../components/Categories';

export default function Books({ memberUser }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const searchInputRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const handleExploreCategory = (category) => {
    handleCategoryChange(category);
    const el = document.getElementById('books');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'var(--gold-light)' }}>
            BOOKNEST Catalog
          </span>
          <h1>Explore Our Book Collection</h1>
          <p>
            Search across curated fiction, science, technology, history, literature, biographies,
            academic education, and children&apos;s classics.
          </p>
        </div>
      </section>

      <BookCollection
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        searchInputRef={searchInputRef}
        memberUser={memberUser}
      />

      <Categories onExploreCategory={handleExploreCategory} />
    </main>
  );
}
