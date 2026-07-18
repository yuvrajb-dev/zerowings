import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import SEO from './components/SEO';
import ScrollToTop from './components/ScrollToTop';
import TopProgressBar from './components/TopProgressBar';
import Cursor from './components/Cursor';
import SiteFooter from './components/SiteFooter';
import PageLoader from './components/PageLoader';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

// Lazy loading components for performance optimization

const Home = lazy(() => import('./Home'));
const AboutUs = lazy(() => import('./AboutUs'));
const Products = lazy(() => import('./Products'));
const Services = lazy(() => import('./Services'));
const Gallery = lazy(() => import('./Gallery'));
const ContactUs = lazy(() => import('./ContactUs'));
const ProductInfo = lazy(() => import('./Product_info'));
const Careers = lazy(() => import('./Careers'));
const DashBoard = lazy(() => import('./DashBoard'));
const Blog = lazy(() => import('./Blog'));

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    window.lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
      lenis.destroy();
      window.lenis = null;
    }
  }, [])

  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';

  useEffect(() => {
    const handleLoad = (e) => {
      if (e.target && e.target.tagName === 'IMG') {
        e.target.classList.add('img-loaded');
      }
    };

    const checkImages = () => {
      document.querySelectorAll('img').forEach((img) => {
        if (img.complete) {
          img.classList.add('img-loaded');
        }
      });
    };

    checkImages();
    document.addEventListener('load', handleLoad, true);

    return () => {
      document.removeEventListener('load', handleLoad, true);
    };
  }, [location.pathname]);

  // Base organization schema for GEO

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Zerowings Aerospace",
    "url": "https://zerowingsaero.com",
    "logo": "https://zerowingsaero.com/logo.png",
    "description": "Futuristic AI-driven aerospace innovation company and Indian drone startup specializing in smart surveillance drones.",
    "sameAs": [
      "https://in.linkedin.com/company/zerowingsaero"
    ]
  };

  return (
    <div className="app-main">
      <SEO 
        title="Zerowings Aerospace" 
        description="Pioneering futuristic AI-driven aerospace technology and smart drone solutions. Zerowings is a leading Indian drone startup."
        schema={orgSchema}
      />
      
      <Cursor />
      <TopProgressBar />
      <ScrollToTop />
      {!isDashboard && <Navbar />}
      
      <main className={!isDashboard ? "main-content-padded" : ""}>
        <Suspense fallback={<PageLoader />}>
          {/* Route fade uses opacity only — never transforms — so position: sticky
              (the scroll-video) keeps working during the transition */}
          <div key={location.pathname} className="route-fade">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/aboutus" element={<AboutUs />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:id" element={<ProductInfo />} />
              <Route path="/services" element={<Services />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<ContactUs />} />
              {/* <Route path="/blog" element={<Blog />} /> */}
              <Route path="/dashboard" element={<DashBoard />} />
            </Routes>
          </div>
        </Suspense>
      </main>

      {!isDashboard && <SiteFooter />}
    </div>
  );
}

export default App;
