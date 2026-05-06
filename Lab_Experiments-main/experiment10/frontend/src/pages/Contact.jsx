const Contact = () => {
  return (
    <div className="main-content">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p className="lead-text">Have questions? We'd love to hear from you.</p>
      </div>

      <div className="auth-container card-shadow" style={{margin: '0 auto'}}>
        <form className="contact-form">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="john@example.com" />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea 
              rows="5" 
              placeholder="How can we help you?" 
              style={{width: '100%', padding: '1rem', background: '#fff', border: '1px solid var(--border)', borderRadius: '6px', fontFamily: 'inherit'}}
            ></textarea>
          </div>
          <button type="submit" className="btn-primary">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
