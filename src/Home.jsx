import { useState, useEffect, useRef } from 'react'
// import reactLogo from './assets/react.svg'\
import { Link } from 'react-router-dom' // essential for buttons that link to other pages, take note 
import heroDesktop from './hero-desktop.png';
import heroMobile from './hero-mobile.png';

import './Home.css'


function Home() {
  const [count, setCount] = useState(0)
  const [isVisible, setVisible] = useState(false)
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 } // Trigger when 20% of card is visible
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);


  return (
    <>
      <div>

 <div className='herosection'>
  <img 
    src={window.innerWidth <= 768 ? heroMobile : heroDesktop} 
    alt="banner" 
    className="hero-bg" 
  />
  <div className='hero-content'>
    <h1>Wake Up to Beano Where <br></br> Every Cup Sparks <br></br>Inspiration.</h1>
    <Link to='/menu'>
    <button>Shop Now</button>
    </Link>
  </div>
</div>

 {/* productsection, best seller */}
<section className='product-section'>
  
<div className='container-1'>
  {/* <Link to='/menu/beverages/cappucino'> */}
<img  src='/images/d.png'/>
{/* </Link> */}
 <h3>Bloom</h3>
 <h6>Inspired by lush leaves <br/> and soft greens. </h6>
 <h4> (Cappucino) </h4>
 <div className='card-footer'>
      <span className='price'>$13</span>
      
    </div>
</div>

<div className='container-2'>
<img  src='/images/b.png'/>
 <h3>Drip</h3>
 <h6>Ride the waves of <br/>flavor with Ocean Drip. </h6>
 <h4> (Latte)</h4>
 <div className='card-footer'>
      <span className='price'>$13</span>
      
    </div>
</div>

<div className='container-3'>
<img  src='/images/c.png'/>
 <h3>Sunset</h3>
 <h6>Warm tones meet cozy <br/> flavors and aroma  </h6>
 <h4> (Mocha)</h4>
 <div className='card-footer'>
      <span className='price'>$13</span>
      
    </div>
    

</div> 

</section>
{/* <button> View Collection</button> */}
      

{/* section 3 */}

    <section className='aboutsection'>
       
       <div className='brewingjoy'>
        <h3>Brewing Joy</h3>
        <h1 >One carefully <br></br>crafted cup at a <br></br>time.</h1>
        <h4 className='brewingjoytext'>From rich, full-bodied blends to smooth, comforting sips,<br></br> every cup at Beano is crafted with intention and love. Whether you're starting <br></br>
          your morning strong or slowing down for a cozy break,
        our coffee is made <br></br> to fit your moment. Thoughtfully sourced beans,
         carefully roasted,<br></br> and brewed just the way you like it because 
         great days start with great coffee.</h4> <br></br>
        
       </div>

{/* order banner */}
      <div
       className='product-card'>
          <img id='latteimage' src='/images/latteart.png'/> 
          <h2>The "Beano <br></br> Favorite"Classic  Signature Latte</h2>
          <h4>$7.00</h4>
          <h5>Caffeine Level 100mg</h5>
          <h5>Our Strong latte with any available syrub. We got you</h5>
          <Link to= '/menu'>
          <h3>  Order Ahead</h3>
          </Link >
     </div>

      </section>
      
     <section className='beanoshopsection'>
      
      <div className='model-img'>
         <img src='/images/model.png'  />
      </div>

      <div className='shopcontent'>

        <h1>Where Coffee <br></br>Meets the Moment</h1>
        <h4>At Beano, coffee is more than a drink 
          it's part of the experience. <br></br>Whether you're on the move,<br></br>
           catching up with friends, or treating yourself to <br></br>
           something indulgent, we're here to make every stop memorable.<br></br>
            From bold brews to comforting bites, Beano blends flavor,<br></br>
             style, and ease into moments you'll want to come back to.<br></br>
            Good coffee. Good food. Great vibes  all in one place.</h4> 
         
         <Link to='/story'>
    <button className='learnmore-btn'>Learn More</button>
    </Link>

      </div>
      
      
      </section> 
      
      <section className='cookies'>

     <div className='pastrysection'>
        <h3>Baked Goods, Pastries & Sandwiches</h3>
        <h1 >Tasty Together <br></br>Beano Shop <br></br> x Coker Steve's <br></br> Bakery </h1>
        <h4 className='brewingjoytext'>Our pastries are baked to golden perfection and crafted to pair beautifully with your favorite cup of coffee. From rich chocolate chip cookies to comforting classics, each bite is soft, buttery, and irresistibly satisfying. Treat yourself, you've earned it.</h4> <br></br>
        <Link to='/menu/treats'>
    <button>Start A Pickup Order</button>
    </Link>
       </div>


     <div className='chip'>
        <img src='/images/cookie.png'></img>
     </div>

      </section>
      
          
   
  
  <section className='gallery-section'>
  <div className='gallery-container'>
    <div className='gallery-slider'>
      {/* First set of images */}
      <img src='/images/gallery1.png' alt='Gallery 1' className='gallery-image' />
      <img src='/images/gallery2.png' alt='Gallery 2' className='gallery-image' />
      <img src='/images/gallery3.png' alt='Gallery 3' className='gallery-image' />
      <img src='/images/gallery4.png' alt='Gallery 4' className='gallery-image' />
      <img src='/images/gallery5.png' alt='Gallery 5' className='gallery-image' />
      
      {/* Duplicate set for seamless loop */}
      <img src='/images/gallery1.png' alt='Gallery 1' className='gallery-image' />
      <img src='/images/gallery2.png' alt='Gallery 2' className='gallery-image' />
      <img src='/images/gallery3.png' alt='Gallery 3' className='gallery-image' />
      <img src='/images/gallery4.png' alt='Gallery 4' className='gallery-image' />
      <img src='/images/gallery5.png' alt='Gallery 5' className='gallery-image' />
    
      {/* Duplicate set for seamless loop */}
      <img src='/images/gallery1.png' alt='Gallery 1' className='gallery-image' />
      <img src='/images/gallery2.png' alt='Gallery 2' className='gallery-image' />
      <img src='/images/gallery3.png' alt='Gallery 3' className='gallery-image' />
      <img src='/images/gallery4.png' alt='Gallery 4' className='gallery-image' />
      <img src='/images/gallery5.png' alt='Gallery 5' className='gallery-image' />
    </div>
  </div>
</section>

{/* worker section */}
<section className='workers'>

      <div className='aboutworkers'>
        <h3>Stronger Jobs Starts Here</h3>
        <h1>Committed to Reinvesting  <br></br>in Community</h1>
        <h4>Stronger careers start here. Behind the counter, more than coffee is being crafted. Our one-year youth job training program empowers young adults in the Buckeye-Shaker neighborhood with real-world skills for work and life. From customer service and leadership to confidence and personal growth, every shift builds momentum toward a brighter future. We're not just serving coffee, we're cultivating purpose, confidence, and opportunity.</h4> 
        
      </div>
   
     <div>
         <img src='/images/beanoworkers.jpg' id='model' />
      </div>
    
   
</section>

{/* review section */}

<section className='reviews-section'>
  <h2 className='reviews-title'>What Our Customers Say</h2>
  
  <div className='reviews-container'>
    
    <div className='review-card'>
      <div className='customer-image'>
        <img src='/images/sarah.jpg' alt='Sarah M.' />
      </div>
      <p className='review-text'>
        "Beano has the best coffee in town! The atmosphere is cozy and the staff 
        is incredibly friendly. My go-to spot every morning."
      </p>
      <h4 className='reviewer-name'>— Sarah M.</h4>
    </div>

    <div className='review-card'>
      <div className='customer-image'>
        <img src='/images/james.jpg' alt='James K.' />
      </div>
      <p className='review-text'>
        "The signature latte is absolutely divine! Perfect balance of flavor 
        and the pastries are always fresh. Highly recommend!"
      </p>
      <h4 className='reviewer-name'>— James K.</h4>
    </div>

    <div className='review-card'>
      <div className='customer-image'>
        <img src='/images/emily.jpg' alt='Emily R.' />
      </div>
      <p className='review-text'>
        "Love the variety and quality at Beano. Whether I need a quick pick-me-up 
        or a place to relax, this is my favorite coffee shop."
      </p>
      <h4 className='reviewer-name'>— Emily R.</h4>
    </div>

  </div>
</section>

{/* EMAIL SECTION */}

<section className='email-section'>
  <div className='email-container'>
    <div className='email-overlay'></div>
    <img src="/images/emailbanner.png" alt="Newsletter banner" className="email-bg" />
    <div className='email-content'>
      <h2>Sign Up to Get Updates and Special Offers</h2>
      <p>Join our community and be the first to know about new blends, exclusive deals, and events.</p>
      <div className='email-form'>
        <input 
          type='email' 
          placeholder='Enter your email address'
          className='email-input'
        />
        <button>Get Started</button>
      </div>
    </div>
  </div>
</section>


      </div>
      <p>
        
      </p>
    </>
  )
}
 
export default Home