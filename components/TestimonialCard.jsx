import React from 'react';
import FiveStars from './FiveStars';

const testimonials = [
  {
    name: "Ashish Acharya",
    rating: "5",
    testimonial: "I\’ve been using IMF Premium 1 for my baby for the past few months and am thrilled with the results! This infant milk formula has been a game-changer for us. The nutritional content is outstanding, providing everything my baby needs...",
    avatarSrc: "/placeholder.svg?height=50&width=50"
  },
  {
    name: "Binod Nepal",
    rating: "5",
    testimonial: " IMFLIFE\’s milk supplement has been amazing for my baby\’s growth and health. It\’s high-quality, safe, and effective. Great customer service too! Highly recommend for infant nutrition. #IMFLIFE #InfantNutrition #QualityCare",
    avatarSrc: "/placeholder.svg?height=50&width=50"
  },
  {
    name: "Deepa Shah",
    rating: "4",
    testimonial: "Good company of infant milk formula! My baby loves it and is growing healthy and strong. The ingredients are top-notch, and I feel confident knowing I'm giving my child the best nutrition available. Highly recommend to all parents!",
    avatarSrc: "/placeholder.svg?height=50&width=50"
  }
];

const TestimonialCard = ({ name, rating, testimonial, avatarSrc }) => (
  <div style={styles.card}>
    <blockquote>
      <p style={styles.testimonial}>"{testimonial}"</p>
      <footer style={styles.footer}>
        
        <div style={styles.userInfo}>
          <div style={styles.name}>{name}</div>
          <FiveStars rating={rating}/>

        </div>
      </footer>
    </blockquote>
  </div>
);

const TestimonialSection = () => (
  <section style={styles.section}

  >
    <div className='grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-16 lg:gap-24  '>
      {testimonials.map((testimonial, index) => (
        <TestimonialCard key={index} {...testimonial} />
      ))}
    </div>
  </section>
);

const styles = {

  section: {
    padding: '48px 16px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '32px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '48px',
    color: 'white',
  },

  card: {
    background: 'rgba(255, 255, 255, 0.1)',
    background: 'linear-gradient(135deg,rgba(34, 34, 34, 0.43),rgba(168, 168, 168, 0.07))',
    backdropFilter: 'blur(10px)',
    borderRadius: '15px',
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    color: 'white',
    overflow: 'hidden',
  },
  testimonial: {
    fontSize: '18px',
    lineHeight: 1.6,
    marginBottom: '20px',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  avatar: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  name: {
    fontWeight: 'bold',
  },
  role: {
    opacity: 0.7,
    fontSize: '14px',
  },
};

export default TestimonialSection;

