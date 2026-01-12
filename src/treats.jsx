import { Link } from 'react-router-dom';
import { products } from './products';

function Treats() {
  // Filter to get only treats (cookies)
  const treats = products.filter(p => p.category === 'treats');

  return (
    <>
      {/* Treats Page with Coffee Pattern Background */}
      <div className='treats-page'>
        
        
        
        <h1>Treats</h1>
        <p>Freshly baked cookies to satisfy your sweet tooth</p>

        {/* Cookie Products Section */}
        <div className='products-container'>

          {/* Loop through all 3 treats */}
          {treats.map(product => (
            <div className='product-item' key={product.id}>
              <img src={product.image} alt={product.name} />
              <h2>{product.name}</h2>
              <p>{product.price}</p>
              <Link to={`/product/${product.id}`}>
                <button className='cookieorder-btn'>Order now</button>
              </Link>
            </div>
          ))}

        </div>
      </div>

      {/* Craving Coffee Section - SEPARATE with its own background */}
      <section className='craving-cookie-section'>
        <div className='craving-overlay'></div>
        <div className='craving-content'>
          <h2 className='craving-title-cookie'>Craving Coffee Too?</h2>
          <Link to='/menu/beverages' className='craving-btn'>
            SEE OUR BEVERAGES
          </Link>
        </div>
      </section>
    </>
  )
}

export default Treats;