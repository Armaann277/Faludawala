import React from 'react';
import Hero from '../components/home/Hero';
import SignatureStrip from '../components/home/SignatureStrip';
import FlavorColorShowcase from '../components/home/FlavorColorShowcase';
import Craftsmanship from '../components/home/Craftsmanship';
import InstagramFeed from '../components/home/InstagramFeed';

export default function Home() {
  return (
    <>
      <Hero />
      <SignatureStrip />
      <FlavorColorShowcase />
      <Craftsmanship />
      <InstagramFeed />
    </>
  );
}
