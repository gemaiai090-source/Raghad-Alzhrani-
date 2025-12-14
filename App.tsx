import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Process } from './components/Process';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-right" dir="rtl">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Process />
      </main>
      <Contact />
    </div>
  );
}

export default App;