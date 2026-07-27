import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import Expertise from './components/Expertise';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="bg-background min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-1">
        <Hero />
        <SelectedWork />
        <Expertise />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
