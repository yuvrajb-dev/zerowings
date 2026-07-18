import React from 'react';
import './Blog.css';
import SEO from './components/SEO';
import { ArrowRight } from 'lucide-react';
import ArticleCard from './components/ArticleCard';
import heroImg from './assets/Services_Hero_1.webp';
import img1 from './assets/Services_Hero_1.webp';
import img2 from './assets/Services_Hero_2.webp';
import img3 from './assets/Services_Hero_3.webp';
import img4 from './assets/Services_Hero_4.webp';

const Blog = () => {
const latestArticles = [
    {
      image: img1,
      title: "The Future of AI-Powered Design Systems",
      description: "How artificial intelligence is reshaping the way we build and maintain design systems at scale, enabling teams to ship faster and with more consistency.",
      date: "Jun 3, 2026",
      readTime: "8 min read"
    },
    {
      image: img2,
      title: "Building Scalable SaaS Products in 2026",
      description: "A deep dive into the architectural patterns, team structures, and engineering practices that power today's fastest-growing SaaS companies.",
      date: "May 28, 2026",
      readTime: "11 min read"
    },
    {
      image: img3,
      title: "How Linear Redefined Developer Experience",
      description: "An in-depth look at how Linear's design philosophy â€” radical simplicity, keyboard-first navigation, and zero compromise on performance â€” won over the developer world.",
      date: "May 20, 2026",
      readTime: "7 min read"
    },
    {
      image: img4,
      title: "The Evolution of Frontend Frameworks",
      description: "Exploring the next generation of web development tools and how they compare to traditional React applications.",
      date: "May 15, 2026",
      readTime: "6 min read"
    }
  ];

  return (
    <div className="blog-page">
      <SEO 
        title="Zerowings Aerospace | Blog" 
        description="Latest updates, case studies, and articles from Zerowings Aerospace."
      />
      <div className="blog-container">
        <div className="blog-hero">
          <div className="blog-hero-content">

            <h1 className="blog-title">
              Insights, <span className="cyan-text">Ideas &</span> <br />
              <span className="cyan-text">Stories</span>
            </h1>
            <p className="blog-description">
              In-depth articles, tutorials, and perspectives on product design, engineering, AI, and the future of building software. Written by practitioners, for practitioners.
            </p>
            <button className="blog-button">
              Explore Articles
              <ArrowRight size={18} className="ml-2" />
            </button>
          </div>
          <div className="blog-hero-featured">
            <ArticleCard 
              image={heroImg}
              title="The Future of AI-Powered Design Systems: How Machines Are Reshaping Creative Workflows"
              description="in which the Artificial intelligence is fundamentally transforming the way product teams build, maintain, and scale design systems. Discover how leading companies are leveraging AI to ship faster, stay consistent, and unlock unprecedented creativity."
              date="Jun 3, 2026"
              readTime="8 min read"
            />
          </div>
        </div>
        
        <div className="blog-divider"></div>
        
        <div className="latest-articles-section">
          <div className="latest-articles-header">
            <h2>Latest Articles</h2>
            <p>{latestArticles.length} articles found</p>
          </div>
          
          <div className="articles-grid">
            {latestArticles.map((article, index) => (
              <ArticleCard 
                key={index}
                image={article.image}
                title={article.title}
                description={article.description}
                date={article.date}
                readTime={article.readTime}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
