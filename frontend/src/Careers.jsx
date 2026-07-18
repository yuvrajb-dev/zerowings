import React from 'react';
import { Rocket, Users, Compass, TrendingUp, GraduationCap, Sprout as Seedling } from 'lucide-react';
import SEO from './components/SEO';
import Reveal from './components/Reveal';
import JobCard from './components/JobCard';
import { jobData } from './utils/jobData';
import './Careers.css';

const whyJoinUs = [
  {
    icon: Rocket,
    title: 'Real aircraft, real missions',
    text: 'The systems you build here fly actual missions coastal surveillance, industrial inspection, defence operations. Your work leaves the ground.',
  },
  {
    icon: Users,
    title: 'A small team that trusts you',
    text: 'We stay lean by design. Decisions happen fast, credit is shared, and every engineer works directly with the founders and the field.',
  },
  {
    icon: Compass,
    title: 'Work beyond your specialty',
    text: 'You will understand how the entire aircraft comes together from airframe and propulsion to autonomy and mission software instead of working on a narrow piece.',
  },
  {
    icon: Seedling,
    title: 'Grow as fast as we do',
    text: 'Early stage deep tech means the role you join is smaller than the one you will hold a year from now. Responsibility scales with you.',
  },
  {
    icon: GraduationCap,
    title: 'Learn across disciplines',
    text: 'Aerostructures, avionics, autonomy, AI you will work beside specialists in each and pick up far more than your own domain.',
  },
  {
    icon: TrendingUp,
    title: 'Build with Speed',
    text: 'Ideas become prototypes in days, not months. You will test, iterate, and ship quickly because the people making decisions are the ones building the product.',
  },
];

const Careers = () => {
  return (
    <div className="careers-page">
      <SEO
        title="Careers | Zerowings Aerospace"
        description="Join our world class engineering team to build the future of autonomous unmanned aerial systems."
        url="/careers"
      />

      {/* Hero Section */}
      <section className="careers-hero">
        <Reveal className="careers-hero-content" splitTitle>
          <p className="careers-kicker">Careers at Zerowings Aerospace</p>
          <h1 className="careers-title">Build the future of autonomous flight</h1>
          <p className="careers-subtitle">
            We are team of engineers building unmanned aerial systems for industrial and defence missions across India. If you like hard problems and real hardware, you will fit right in.
          </p>
          <div className="careers-hero-meta">
            <span>Bangalore, India</span>
            <span className="careers-hero-meta-dot" aria-hidden="true" />
            <span>Full-time roles</span>
            <span className="careers-hero-meta-dot" aria-hidden="true" />
            <span>On-site </span>
          </div>
        </Reveal>
      </section>

      {/* Why Join Us */}
      <section className="careers-why-section">
        <Reveal className="careers-why-header" splitTitle>
          <h2 className="careers-why-title">Why join us</h2>
          <p className="careers-why-intro">
            We are building serious machines for serious work and the way we work matters as much as what we build.
          </p>
        </Reveal>

        <div className="careers-why-grid">
          {whyJoinUs.map((item) => (
            <Reveal key={item.title} className="careers-why-item">
              <span className="careers-why-icon">
                <item.icon size={20} strokeWidth={2} />
              </span>
              <h3 className="careers-why-item-title">{item.title}</h3>
              <p className="careers-why-item-text">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Open Positions Grid */}
      <section className="careers-listings-section">
        <Reveal className="careers-listings-header" delay={0.3}>
          <h2 className="careers-listings-title">Open Positions</h2>
          <span className="careers-listings-count">{jobData.length} Roles Available</span>
        </Reveal>

        <div className="careers-grid">
          {jobData.map((job, index) => (
            <Reveal key={job.id} delay={0.1 * (index % 3)} className="careers-grid-item">
              <JobCard job={job} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Careers;
