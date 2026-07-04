import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <>
      {/* Top sticky responsive Navbar */}
      <Navbar />

      {/* Main page content area wrapper */}
      <main className="flex-grow-1">
        {children}
      </main>

      {/* Base multi-column Footer */}
      <Footer />
    </>
  );
}
