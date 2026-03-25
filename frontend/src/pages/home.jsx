import React from 'react'
import { Hero } from '../components/hero.jsx'
import { Services } from './services.jsx';
import { ServiceCard } from '../components/ServiceCard.jsx';
import { Contact } from './contact.jsx';
import { About } from './about.jsx';

export const Home = () => {
  return (
    <>
      <Hero />
      <About/>
      <ServiceCard />
      <Contact/>


    </>
  );  
};

