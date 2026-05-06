const About = () => {
  return (
    <div className="main-content">
      <div className="page-header">
        <h1>About <span style={{fontWeight: '400'}}>E-Shop</span></h1>
        <p className="lead-text">Empowering your lifestyle with the finest selection of premium tech and designer gear.</p>
      </div>

      <div className="about-grid">
        <div className="content-box card-shadow">
          <h2>Our Story</h2>
          <p>
            Founded in 2024, E-Shop started with a simple vision: to bridge the gap between premium quality and accessibility. What began as a small curated list of tech enthusiasts has grown into a leading destination for lifestyle and electronics in India.
          </p>
          <p style={{marginTop: '1rem'}}>
            We believe that the tools you use and the products you surround yourself with should reflect your ambition and style. That's why we meticulously vet every brand and item in our catalog.
          </p>
        </div>

        <div className="content-box card-shadow">
          <h2>Our Mission</h2>
          <p>
            Our mission is to provide an unparalleled shopping experience by combining a minimalist, intuitive interface with world-class customer service. We aim to be the most trusted name in the MERN-stack e-commerce space, delivering value to thousands of customers daily.
          </p>
        </div>
      </div>

      <div className="values-section">
        <h2 style={{textAlign: 'center', marginBottom: '3rem', fontSize: '2rem'}}>Our Core Values</h2>
        <div className="contact-info">
          <div className="info-card card-shadow">
            <div className="icon">🏆</div>
            <h4>Excellence</h4>
            <p>We never settle for "good enough." Every product is a masterpiece of design and function.</p>
          </div>
          <div className="info-card card-shadow">
            <div className="icon">🛡️</div>
            <h4>Integrity</h4>
            <p>Transparency is our foundation. From pricing to shipping, we keep it honest and clear.</p>
          </div>
          <div className="info-card card-shadow">
            <div className="icon">🚀</div>
            <h4>Innovation</h4>
            <p>We constantly evolve our platform to ensure you have the smoothest shopping journey possible.</p>
          </div>
        </div>
      </div>

      <div className="content-box card-shadow" style={{marginTop: '3rem', textAlign: 'center'}}>
        <h2>Join Our Community</h2>
        <p>
          Over 50,000 happy customers have already upgraded their lives with E-Shop. 
          Be the first to know about our exclusive launches and seasonal offers.
        </p>
      </div>
    </div>
  );
};

export default About;
