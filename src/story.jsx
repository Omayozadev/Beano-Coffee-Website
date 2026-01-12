import { Link } from 'react-router-dom' // essential for buttons that link to other pages, take note 

function Story() {
  return (
    <div>
      {/* Header Section */}
      <section className="ourstoryheader">
        <h1>Our Story</h1>
      </section>

      {/* Main Story Section */}
      <section className='beanoshopsection'>
        <div>
          <img src='/images/model.png' id='model' alt='Beano Coffee Shop' />
        </div>

        <div className='shopcontent'>
          <h1>Where Coffee <br />Meets the Moment</h1>
          <h4>At Beano, coffee is more than a drink—
            it's part of the experience. <br />Whether you're on the move,<br />
            catching up with friends, or treating yourself to <br />
            something indulgent, we're here to make every stop memorable.<br />
            From bold brews to comforting bites, Beano blends flavor,<br />
            style, and ease into moments you'll want to come back to.<br />
            Good coffee. Good food. Great vibes—all in one place.</h4>
          <button>Order Now</button>
        </div>
      </section>

      {/* How It Started Section */}
      <section className='beano-origins'>
        <div className='origins-content'>
          <h2>How It All Began</h2>
          <p>
            Born in the heart of Birmingham, Beano started with a simple idea: 
            create a space where quality coffee meets genuine hospitality. 
            We noticed our city needed more than just another coffee shop
            it needed a place where people could truly connect, relax, and enjoy 
            exceptional brews crafted with care.
          </p>
          <p>
            From our first espresso shot to today, we've been committed to 
            sourcing the finest beans and perfecting every cup. What began as 
            a dream has grown into a beloved Birmingham staple, serving thousands 
            of happy customers who've made Beano part of their daily routine.
          </p>
        </div>
        <div className='origins-image'>
          <img src='/images/coffeepowder.jpg' alt='Coffee beans' />
        </div>
      </section>

      {/* Our Values Section */}
      <section className='beano-values'>
        <h2>What We Stand For</h2>
        <div className='values-grid'>
          <div className='value-card'>
            <img src='/images/quality-icon.png' alt='Quality' />
            <h3>Quality First</h3>
            <p>We source premium beans from sustainable farms and craft every drink with precision and care.</p>
          </div>

          <div className='value-card'>
            <img src='/images/community-icon.png' alt='Community' />
            <h3>Community Focused</h3>
            <p>Beano is more than a coffee shop—it's a gathering place for Birmingham's vibrant community.</p>
          </div>

          <div className='value-card'>
            <img src='/images/sustainability-icon.png' alt='Sustainability' />
            <h3>Eco-Conscious</h3>
            <p>From compostable cups to ethically sourced ingredients, we care about our planet's future.</p>
          </div>

          <div className='value-card'>
            <img src='/images/innovation-icon.png' alt='Innovation' />
            <h3>Always Evolving</h3>
            <p>We're constantly experimenting with new flavors and techniques to surprise and delight you.</p>
          </div>
        </div>
      </section>

      {/* Meet The Team Section */}
      <section className='meet-team'>
        <h2>The People Behind Your Coffee</h2>
        <p className='team-intro'>
          Our talented baristas are the heart of Beano. Passionate about coffee 
          and dedicated to your experience, they're here to make every visit special.
        </p>
        <div className='team-grid'>
          <div className='team-member'>
            <img src='/images/barista1.jpg' alt='Head Barista' />
            <h3>Sarah Mitchell</h3>
            <p>Head Barista</p>
          </div>

          <div className='team-member'>
            <img src='/images/barista2.jpg' alt='Coffee Expert' />
            <h3>James Chen</h3>
            <p>Coffee Expert</p>
          </div>

          <div className='team-member'>
            <img src='/images/barista3.jpg' alt='Pastry Chef' />
            <h3>Emma Davies</h3>
            <p>Pastry Chef</p>
          </div>
        </div>
      </section>

      {/* Birmingham Connection Section */}
      <section className='birmingham-love'>
        <div className='birmingham-content'>
          <h2>Proudly Birmingham</h2>
          <p>
            We love being part of this incredible city. From the bustling streets 
            to the friendly faces, Birmingham's energy inspires everything we do. 
            Whether you're a local or just visiting, we're here to give you a 
            taste of true Birmingham hospitality—with a perfect cup of coffee in hand.
          </p>
          <p>
            You'll find us in the heart of the city, ready to fuel your day with 
            the finest brews and freshest treats. Pop in before work, during lunch, 
            or whenever you need a moment to yourself. We can't wait to see you!
          </p>
        </div>
        <div className='birmingham-image'>
          <img src='/images/birmingham.jpg' alt='Birmingham' />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className='story-cta'>
        <h2>Ready to Experience Beano?</h2>
        <p>Visit us today and discover why Birmingham loves Beano</p>
        <div className='cta-buttons'>
            <Link>
          <button className='primary-btn'>Find Our Location</button>
           </Link> <br></br><br></br>
          <Link to='/menu'>
          <button className='secondary-btn'>View Menu</button>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Story