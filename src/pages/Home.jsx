import React from 'react';
import Hero from '../components/home/Hero';
import SignatureStrip from '../components/home/SignatureStrip';
import FlavorColorShowcase from '../components/home/FlavorColorShowcase';
import BrandStory from '../components/home/BrandStory';
import InstagramGallery from '../components/home/InstagramGallery';

export default function Home() {
  return (
    <>
      <Hero />
      <SignatureStrip />
      <FlavorColorShowcase />
      <BrandStory />
      <InstagramGallery />
    </>
  );
}
