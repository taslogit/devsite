import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Prices from '../components/Prices';
import Reviews from '../components/Reviews';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import FloatingCallButton from '../components/FloatingCallButton';
import FloatingContactButton from '../components/FloatingContactButton';

export default function Home() {
    return (
        <div className="min-h-screen">
            <Header />
            <Hero />
            <About />
            <Services />
            <Prices />
            <Reviews />
            <Contact />
            <Footer />
            <FloatingCallButton />
            <FloatingContactButton />
        </div>
    );
}