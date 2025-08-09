
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import OurWork from './components/OurWork';
import WhyChoose from './components/WhyChoose';
import Team from './components/Team';
import FAQ from './components/FAQ';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text-body">
      <Header />
      <main className="px-4 sm:px-6 lg:px-8 overflow-hidden">
        <Hero />
        <About />
        <Services />
        <OurWork />
        <WhyChoose />
        <Team />
        <FAQ />
      </main>
      <ContactUs />
      <Footer />
    </div>
  );
};

export default App;
