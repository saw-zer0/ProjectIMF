import React from 'react';

const testimonials = [
  {
    name: "Alice Johnson",
    role: "CEO, TechCorp",
    testimonial: "This product has revolutionized our workflow. It's intuitive, powerful, and a joy to use.",
    avatarSrc: "/placeholder.svg?height=50&width=50"
  },
  {
    name: "Bob Smith",
    role: "Designer, CreativeCo",
    testimonial: "I've tried many similar tools, but this one stands out. It's become an essential part of my design process.",
    avatarSrc: "/placeholder.svg?height=50&width=50"
  },
  {
    name: "Carol Davis",
    role: "Marketing Manager, BrandX",
    testimonial: "The analytics features are top-notch. It's helped us make data-driven decisions and improve our campaigns.",
    avatarSrc: "/placeholder.svg?height=50&width=50"
  }
];

const TestimonialCard = ({ name, role, testimonial, avatarSrc }) => (
  <div style={styles.card}>
    <blockquote>
      <p style={styles.testimonial}>"{testimonial}"</p>
      <footer style={styles.footer}>
        
        <div style={styles.userInfo}>
          <div style={styles.name}>{name}</div>
          <div style={styles.role}>{role}</div>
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

