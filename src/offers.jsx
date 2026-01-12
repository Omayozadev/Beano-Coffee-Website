import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Offers() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I join the Beano Rewards Program?",
      answer: "Simply sign up for a free account on our website or mobile app. You'll start earning points immediately with your first purchase!"
    },
    {
      question: "How do I earn points?",
      answer: "Earn 1 point for every £1 spent. Plus, get bonus points on your birthday, for referring friends, and during special promotions."
    },
    {
      question: "When do my points expire?",
      answer: "Points are valid for 12 months from the date they're earned. Keep making purchases to keep your points active!"
    },
    {
      question: "How do I redeem my rewards?",
      answer: "Once you've accumulated enough points, you can redeem them directly at checkout in-store or online. Check your account to see available rewards."
    },
    {
      question: "Can I use multiple rewards in one transaction?",
      answer: "Yes! You can combine multiple rewards in a single purchase, subject to terms and conditions."
    },
    {
      question: "What if I forgot to scan my rewards card?",
      answer: "No worries! Show your receipt to a staff member within 7 days and we'll add the points to your account."
    }
  ];

  return (
    <div className="offers-page">
      <section className="ourstoryheader">
        <h1>Our Offers</h1>
      </section>

      {/* Rewards Program Section */}
      <section className="rewards-program">
        <div className="rewards-container">
          <h2>Beano Rewards Program</h2>
          <p className="rewards-intro">
            Every cup counts! Join our rewards program and start earning points with every purchase.
          </p>

          <div className="rewards-grid">
            <div className="reward-card">
              <div className="reward-card">
  <div className="reward-icon">
    <img src="/images/point.png" alt="Earn Points" />
  </div>
  <h3>Earn Points</h3>
  <p>Get 1 point for every £1 spent on food and beverages.</p>
</div>

<div className="reward-card">
  <div className="reward-icon">
    <img src="/images/redeem.png" alt="Redeem Rewards" />
  </div>
  <h3>Redeem Rewards</h3>
  <p>Use your points for free drinks, pastries, and exclusive merchandise.</p>
</div>

<div className="reward-card">
  <div className="reward-icon">
    <img src="/images/birthday.png" alt="Birthday Bonus" />
  </div>
  <h3>Birthday Bonus</h3>
  <p>Celebrate with a free drink on your special day!</p>
</div>

<div className="reward-card">
  <div className="reward-icon">
    <img src="/images/exclusive.png" alt="Exclusive Perks" />
  </div>
  <h3>Exclusive Perks</h3>
  <p>Early access to new menu items and special promotions.</p>
</div> 
</div>
          </div>

          <div className="rewards-tiers">
            <h3>Membership Tiers</h3>
            <div className="tiers-container">
              <div className="tier">
                <h4>Bean Starter</h4>
                <p className="tier-requirement">0-99 points</p>
                <ul>
                  <li>Earn 1 point per £1</li>
                  <li>Birthday reward</li>
                  <li>Exclusive offers</li>
                </ul>
              </div>

              <div className="tier tier-gold">
                <h4>Gold Roast</h4>
                <p className="tier-requirement">100-299 points</p>
                <ul>
                  <li>Earn 1.25 points per £1</li>
                  <li>Free refills on drip coffee</li>
                  <li>All Bean Starter benefits</li>
                </ul>
              </div>

              <div className="tier tier-premium">
                <h4>Premium Blend</h4>
                <p className="tier-requirement">300+ points</p>
                <ul>
                  <li>Earn 1.5 points per £1</li>
                  <li>Priority service</li>
                  <li>Quarterly free drink vouchers</li>
                  <li>All Gold Roast benefits</li>
                </ul>
              </div>
            </div>
          </div>

          
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-container">
          <h2>Frequently Asked Questions</h2>
          
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openFaq === index ? 'active' : ''}`}
              >
                <button 
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-toggle">{openFaq === index ? '−' : '+'}</span>
                </button>
                {openFaq === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
           {/* Call to Action Section */}
      <section className='offers-cta'>
        <h2>Still Have More Questions About The Program?</h2>
        <p>Contact us at <a href="mailto:rewards@beanocoffee.com">rewards@beanocoffee.com</a> or call <a href="tel:+448001234567">(44) 800-123-4567</a></p>
        
        
      </section>

        </div>
      </section>
      
    </div>
  );
}

export default Offers;