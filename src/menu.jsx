import { Link } from 'react-router-dom'


function Menu() {
  return (
    <div className='menu-page'>
      <h1>Our Menu</h1>
      
      {/* here i changed div which it was wrapped in before
       to link so whe that image is clicked on it takes 
       user to its own product page */}


      <div className="containers">
        <Link to='/menu/beverages' className="beverages" >
          <img src="/images/beverages.png"></img>
          <h3>Beverages</h3>
        </Link>
      
        <Link to='/menu/treats'className="treats">
          <img src="/images/treats.png"></img>
          <h3>Treats</h3>
        </Link>
        
        <Link to='/menu/combomeals' className="combo-meals">
          <img src="/images/combomeals.png"  ></img>
          <h3>Combo Meals</h3>
        </Link>



      </div>
    </div>
  )
}

export default Menu