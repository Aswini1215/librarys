import React, { useState, useRef } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Statistics from '../components/Statistics';
import Categories from '../components/Categories';
import BookCollection from '../components/BookCollection';
import Features from '../components/Features';
import Membership from '../components/Membership';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';

export default function Home({ memberUser }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const searchInputRef = useRef(null);

  const handleSearchBooks = () => {
    const booksSection = document.getElementById('books');
    booksSection?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 550);
  };

  const handleExploreCategory = (categoryName) => {
    setSelectedCategory(categoryName);
    const booksSection = document.getElementById('books');
    booksSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <Hero onSearchBooks={handleSearchBooks} />
      <About />
      <Statistics />
      <Categories onExploreCategory={handleExploreCategory} />
      <BookCollection
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchInputRef={searchInputRef}
        memberUser={memberUser}
      />
      <Features />
      <Membership />
      <Gallery />
      <Contact />
    </main>
  );
}
