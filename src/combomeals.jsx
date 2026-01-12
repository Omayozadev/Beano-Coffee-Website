import { Link } from 'react-router-dom';
import { products } from './products';

function Combomeals() {
  // Filter to get only combo products
  const combos = products.filter(p => p.category === 'combos');

  return (
    <>
      {/* Combo Meals Page */}
      <div className='treats-page'>
        

        {/* Header Section */}
        <h1>Combo Meals</h1>
        <p>Freshly baked cookies and Coffee to satisfy your sweet tooth</p>

        {/* Combo Products Section */}
        <div className='products-container'>

          {/* Loop through all 9 combos */}
          {combos.map(product => (
            <div className='product-item' key={product.id}>
              <img src={product.image} alt={product.name} />
              <h2>{product.name}</h2>
              <div className='product-pricing'>
                <p className='product-price'>{product.price}</p>
                {product.savings && (
                  <span className='savings-badge'>{product.savings}</span>
                )}
              </div>
              <Link to={`/product/${product.id}`}>
                <button className='cookieorder-btn'>Order now</button>
              </Link>
            </div>
          ))}

        </div>
      </div>

      {/* INFLUENCER Section - SEPARATE with its own background */}
      <section className='influencer-section'>
        <div className='influencer-overlay'></div>
        <div className='influencer-content'>
          <h2 className='influencer-title'>CHECK OUT OUR Events</h2>
          <Link to='/events' className='influencer-craving-btn'>
            Check it out
          </Link>
        </div>
      </section>
    </>
  )
}

export default Combomeals;