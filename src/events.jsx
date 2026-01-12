import { Link } from 'react-router-dom'

function Events() {
  return (
    <div className="events-page">
       <section className="oureventheader">
        <h1>Our Events</h1>
       </section>
       <section className='beano-origins'>
        <div className='origins-content'>
          <h2>Host An Event at Beano</h2>
          <p>
            At Beano Coffee, we’re about more than great coffee we’re 
            about bringing people together. That’s why we’re happy to
             offer our cozy space at no cost to individuals and groups
              looking to connect, collaborate, or create.

            Whether you’re hosting a book club, organizing a nonprofit meetup,
             or simply need a relaxed place for meaningful conversation, Beano 
             Coffee is open to you. While there’s no rental fee, we suggest a $50 
             donation to help us continue brewing quality coffee, supporting local jobs,
              and investing in our community.
          </p>
          <p>
            Every cup shared and every gathering hosted helps fuel what we stand for connection, creativity, and community.

Ready to reserve your spot? Click here to book your space.
Let’s create something special together
          </p>
          <button>
            Book Now
          </button>
        </div>
        <div className='origins-image'>
          <img src='/images/beanoshop.png' alt='Coffee beans' />
        </div>
      </section>
       
     {/* Call to Action Section */}
      <section className='offers-cta'>
        <h2>Still Have More Questions About The Program?</h2>
        <p>Contact us at <a href="mailto:events@beanocoffee.com">events@beanocoffee.com</a> or call <a href="tel:+448001234567">(44) 800-123-4567</a></p>
        
        
      </section>
       
    </div>
  )
}

export default Events