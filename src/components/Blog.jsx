import React from 'react';
import { motion } from 'framer-motion';
import './Blog.css';

// Import local images from assets
import blogBurger from '../assets/Service1.jpg';
import blogBook from '../assets/Service2.jpg';
import blogSkincare from '../assets/Service3.jpg';
import blogTote from '../assets/Service4.jpg';

const posts = [
  {
    image: blogBurger,
    date: '10.12.2025',
    title: 'Delicious Designs: Crafting a Digital Menu',
    link: '#'
  },
  {
    image: blogBook,
    date: '10.12.2025',
    title: "Telling Your Brand's Unique Story Digitally",
    link: '#'
  },
  {
    image: blogSkincare,
    date: '10.12.2025',
    title: 'Branding Your Skincare Products For Success',
    link: '#'
  },
  {
    image: blogTote,
    date: '10.12.2025',
    title: 'The Power of Visual Branding Today',
    link: '#'
  }
];

const Blog = () => {
  return (
    <section className="blog-section" id="blog">
      {/* Curved abstract background graphics */}
      <div className="blog-bg-lines"></div>

      <div className="blog-container">
        
        {/* Header Block */}
        <div className="blog-header" data-reveal="fade">
          <span className="blog-tag">Our Blog & Article Updates _</span>
          <h2 className="blog-heading">
            Public Relations, Influencer Marketing,<br />
            Fashion Trends, Branding and Strategy,
          </h2>
        </div>

        {/* Blog Grid */}
        <div className="blog-grid">
          {posts.map((post, index) => (
            <motion.div 
              key={post.title}
              className="blog-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Image Container */}
              <div className="blog-card__image-wrapper">
                <img src={post.image} alt={post.title} className="blog-card__image" />
              </div>

              {/* Card Meta */}
              <span className="blog-card__date">{post.date}</span>

              {/* Title */}
              <h3 className="blog-card__title">{post.title}</h3>

              {/* Explore Button */}
              <a href={post.link} className="blog-card__btn">
                Explore The Article
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;
