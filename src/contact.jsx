import { Link } from 'react-router-dom';

function Contact() {
  return (
    <div className="contact-page">
      {/* Header Section */}
      <section className="ourstoryheader">
        <h1>Contact Us</h1>
       
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="contact-container">
          
          {/* Contact Form */}
          <div className="contact-form-section">
            <h2>Send us a Message</h2>
            <p className="form-description">Have a question or feedback? Fill out the form below and we'll get back to you soon.</p>
            
            <form className="contact-form">
              <div className="form-row">
                <input type="text" placeholder="First Name" required />
                <input type="text" placeholder="Last Name" required />
              </div>
              
              <input type="email" placeholder="Email Address" required />
              <input type="tel" placeholder="Phone Number" />
              
              <select required>
                <option value="">Select a Topic</option>
                <option value="general">General Inquiry</option>
                <option value="catering">Catering Services</option>
                <option value="events">Host an Event</option>
                <option value="feedback">Feedback</option>
                <option value="careers">Careers</option>
                <option value="other">Other</option>
              </select>
              
              <textarea 
                placeholder="Your Message" 
                rows="6" 
                required
              ></textarea>
              
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>

          {/* Contact Info Sidebar */}
          <div className="contact-info-section">
            <div className="info-card">
              <div className="info-icon">
                <img src="/images/location-icon.png" alt="Location" />
              </div>
              <h3>Visit Us</h3>
              <p>Broad Street<br/>Birmingham, UK</p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="info-link">
                Get Directions →
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <img src="/images/phone-icon.png" alt="Phone" />
              </div>
              <h3>Call Us</h3>
              <p>(44) 800-123-4567</p>
              <a href="tel:+448001234567" className="info-link">
                Call Now →
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <img src="/images/email-icon.png" alt="Email" />
              </div>
              <h3>Email Us</h3>
              <p>hello@beanocoffee.com</p>
              <a href="mailto:hello@beanocoffee.com" className="info-link">
                Send Email →
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <img src="/images/clock-icon.png" alt="Hours" />
              </div>
              <h3>Opening Hours</h3>
              <p>
                <strong>Monday - Friday</strong><br/>
                7:00 AM - 9:00 PM<br/><br/>
                <strong>Saturday - Sunday</strong><br/>
                8:00 AM - 8:00 PM
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2429.5892857766!2d-1.898996484238!3d52.477810979811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4870bc87e8e0c0c3%3A0x7a7a5f3f5f3f5f3f!2sBroad%20Street%2C%20Birmingham!5e0!3m2!1sen!2suk!4v1234567890123"
            width="100%"
            height="450"
            style={{border: 0}}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Beano Coffee House Location"
          ></iframe>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="contact-faq">
        <div className="faq-content">
          <h2>Looking for Something Else?</h2>
          <div className="faq-links">
            <Link to="/offers" className="faq-link-card">
              <span className="faq-icon">
                <img src="/images/gift-icon.png" alt="Rewards" />
              </span>
              <h3>Rewards Program</h3>
              <p>Learn about our loyalty program</p>
            </Link>
            
            <Link to="/events" className="faq-link-card">
              <span className="faq-icon">
                <img src="/images/event-icon.png" alt="Events" />
              </span>
              <h3>Host an Event</h3>
              <p>Book our space for your event</p>
            </Link>
            
            <Link to="/menu" className="faq-link-card">
              <span className="faq-icon">
                <img src="/images/coffee-icon.png" alt="Menu" />
              </span>
              <h3>View Menu</h3>
              <p>Explore our full menu</p>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Contact;