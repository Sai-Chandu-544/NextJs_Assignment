"use client"

import {Navbar} from "./components/navbar"
import { HeroSection } from './components/HeroSection';
import { FeaturedSection } from './components/FeaturedSection';
import { Testimonials } from './components/Testimonials';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';


export default function HomePage() {


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
    
    <Navbar/>
    <HeroSection/>
    <FeaturedSection/>
    <Testimonials/>
    <PricingSection/>
    <ContactSection/>
    <Footer/>
  
    
    </div>
  );
}