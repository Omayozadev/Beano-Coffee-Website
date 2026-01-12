import { useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from './Home'
import Menu from './menu'
import Beverages from './beverages'
import Treats from './treats'
import Combomeals from './combomeals'
import Story from './story'
import Offers from './offers'
import Events from './events'
import Login from './login'
import Signup from './signup'
import Contact from './contact'
import ProductDetail from './productdetail'
import { useEffect } from 'react'; 
import { useLocation } from 'react-router-dom';
import CustomizeDrink from './CustomizeDrink';


  

// ScrollToTop component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  // Uncomment these lines!
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); 

  return(
    <BrowserRouter>
      <ScrollToTop />
      
      {/* navigation bar/ menu bar */}
      <nav className='navbar'>
  <Link to='/' className='logo-link'>
    <img id='logo' src='/images/beano (1).png' alt='Beano Coffee Logo' />
  </Link>
  
  {/* ADDED THIS HAMBURGER BUTTON FOR MOBILE VIEW + JAVASCIPT*/}
  <button className='menu-toggle' onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
    <span></span>
    <span></span>
    <span></span>
  </button>
  
  <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
    <Link to='/menu' className="nav-item" onClick={() => setMenuOpen(false)}>Menu</Link>
    <Link to='/story' className="nav-item" onClick={() => setMenuOpen(false)}>Our Story</Link>
    <Link to='/offers' className="nav-item" onClick={() => setMenuOpen(false)}>Offers</Link>
    <Link to='/events' className="nav-item" onClick={() => setMenuOpen(false)}>Events</Link>
    <Link to='/contact' className="nav-item" onClick={() => setMenuOpen(false)}>Contact Us</Link>
 
    <button onClick={() => { setShowSignup(true); setMenuOpen(false); }} className="nav-item nav-btn">Sign Up</button>

    <button className='cart-btn'>
      <svg 
        width="20" 
        height="20" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2"
        className='cart-icon'
      >
        <circle cx="9" cy="21" r="1"/>
        <circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
    </button>
  </div>
</nav>
    
      {/* router links */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/menu/beverages' element={<Beverages />} />
        <Route path='/menu/treats' element={<Treats />} />
        <Route path='/menu/combomeals' element={<Combomeals />} />
        <Route path='/product/:id' element= {<ProductDetail/>}/> 
        <Route path='/story' element={<Story />} />
        <Route path='/offers' element={<Offers />} />
        <Route path='/events' element={<Events />} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/customize/:id' element={<CustomizeDrink/>}/>
      </Routes>

      {/* Login Modal - Shows on top of any page */}
      {showLogin && (
        <Login 
          onClose={() => setShowLogin(false)} 
          onSwitchToSignup={() => {
            setShowLogin(false);
            setShowSignup(true);
          }} 
        />
      )}

      {/* Signup Modal - Shows on top of any page */}
      {showSignup && (
        <Signup 
          onClose={() => setShowSignup(false)} 
          onSwitchToLogin={() => {
            setShowSignup(false);
            setShowLogin(true);
          }} 
        />
      )}

      {/* footer section */}
      <footer className='footer'>
        <div className='footer-content'>
          
          <div className='footer-column footer-brand'>
            <Link to= '/' className='footer-logo-circle'>
              <img src='/images/beano (1).png' alt='beano logo'></img>
              <p className='footer-tagline'>COFFEEHOUSE</p>
            </Link>
          </div>

          <div className='footer-column'>
            <h4 className='footer-heading'>Beano Coffee House</h4>
            <address className='footer-address'>
              <a href='https://maps.google.com' target='_blank' rel='noopener noreferrer'>
                Broad Street<br/>
                Birmingham, Uk
              </a>
            </address>
            <a href='tel:+448001234567' className='footer-phone'>(44) 800-123-4567</a>
            <p className='footer-hours'>
              <strong>Open Monday - Friday</strong><br/>
              7am-9pm
            </p>
            <div className='footer-social'>
              <a href='#' aria-label='Facebook'>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
              <a href='#' aria-label='TikTok'>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                </svg>
              </a>
              <a href='#' aria-label='Instagram'>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="none" stroke="white" strokeWidth="2"/>
                  <circle cx="17.5" cy="6.5" r="1.5" fill="white"/>
                </svg>
              </a>
            </div>
          </div>

          <div className='footer-column'>
  <nav className='footer-nav'>
    <Link to='/'>Home</Link>
    <Link to='/story'>Our Story</Link>
    <Link to='/menu'>Beano Menu</Link>
    <Link to='/community'>Community</Link>
    <Link to='/events'>Event</Link>
  </nav>
</div>

<div className='footer-column'>
  <nav className='footer-nav'>
    <Link to='/order'>Order Online</Link>
    <Link to='/menu'>Full Menu</Link>
    <Link to='/catering'>Catering</Link>
    <Link to='/merch'>Merch</Link>
    <Link to='/events'>Host an Event</Link>
    <Link to='/newsletter'>The Drip</Link>
    <Link to='/donate'>Donate</Link>
  </nav>
</div>

          <div className='footer-column footer-about'>
            <p>
              Once a neighborhood café, now a thriving coffeehouse, Beano is where strong 
              coffee fuels stronger careers and the strongest community. Join us in 
              transforming Birmingham one cup, one connection at a time.
            </p>
          </div>

        </div>

        <div className='footer-bottom'>
          <p>
            ©2026, Beano Coffee House. All Rights Reserved. Any unauthorized duplication of content herein will result in prosecution. 
            Beano Coffee House is a registered business. All proceeds support our community programs. 
            <a href='#privacy'>Privacy Policy</a> | <a href='#terms'>Terms of Use</a> | <a href='#refund'>Refund Policy</a>
          </p>
        </div>
      </footer>
    
    </BrowserRouter>
  )
}

export default App