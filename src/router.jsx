import React from 'react';
import { createBrowserRouter, Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppFloatButton from './components/layout/WhatsAppFloatButton';
import SEO from './components/shared/SEO';
import PageTransition from './components/shared/PageTransition';
import BackToTop from './components/shared/BackToTop';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function Layout() {
  const location = useLocation();

  return (
    <>
      <SEO path={location.pathname} />
      <Navbar />
      <main style={{ flexGrow: 1 }}>
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppFloatButton />
      <BackToTop />
      <ScrollRestoration />
    </>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'menu', element: <Menu /> },
      { path: 'about', element: <About /> },
      { path: 'gallery', element: <Gallery /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
]);
