import { Link } from 'react-router-dom';
import { products } from './products';

function Beverages() {
  // Filter to get only beverages from the products array
  const beverages = products.filter(p => p.category === 'beverages');

  return (
    <div className='beverage-page'>
      
      {/* Header Section */}
      <h1>Beverage</h1>
      <p>Treat yourself to something sweet with our new iced coffee, 
        available in your choice of fountain beverage.</p>

      {/* Beverage Products Section */}
      <div className='products-container'>
        
        {/* Loop through beverages and create a card for each */}
        {beverages.map(product => (
          <div className='product-item' key={product.id}>
            <img src={product.image} alt={product.name} />
            <h2>{product.name}</h2>
            <p>{product.price}</p>
            {/* Link to product detail page */}
            <Link to={`/product/${product.id}`}>
              <button className='coffeeorder-btn'>Order now</button>
            </Link>
          </div>
        ))}

      </div>

      {/* Craving cookies Section - AFTER products */}
      <section className='craving-coffee-section'>
        <div className='craving-overlay'></div>
        <div className='craving-content'>
          <h2 className='craving-title-coffee'>CRAVING COOKIE TOO?</h2>
          <Link to='/menu/treats' className='craving-btn'>
            SEE OUR COOKIES
          </Link>
        </div>
      </section>

    </div>
  )
}

export default Beverages;