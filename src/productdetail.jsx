import { useParams, Link } from 'react-router-dom';
import { products } from './products';

function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <h1>Product Not Found</h1>
        <Link to="/menu">Back to Menu</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <section className="productheader">
        <h1>{product.name}</h1>
      </section>

      <section className="product-detail-content">
        <div className="product-container">
          
          {/* Product Image */}
          <div className="product-image-section">
            <img src={product.image} alt={product.name} />
          </div>

          {/* Product Info */}
          <div className="product-info-section">
            <h2>{product.name}</h2>
            <p className="product-price">{product.price}</p>
            
            {product.savings && (
              <p className="product-savings">{product.savings}</p>
            )}
            
            <p className="product-description">{product.description}</p>

            {/* Ingredients (for beverages and treats) */}
            {product.ingredients && (
              <div className="product-ingredients">
                <h3>Ingredients</h3>
                <ul>
                  {product.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* What's Included (for combos) */}
            {product.includes && (
              <div className="product-includes">
                <h3>This Combo Includes</h3>
                <ul>
                  {product.includes.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Allergens */}
            <div className="product-allergens">
              <h3>⚠️ Allergen Information</h3>
              <p>Contains: {product.allergens.join(", ")}</p>
            </div>

            {/* Customize Prompt - Only for beverages and combosmeals */}
{(product.category === 'beverages' || product.category === 'combos') && (
  <div className='customize-prompt'>
    <p>Want to customize? <Link to={`/customize/${product.id}`} className='customize-link'>Build Your Perfect {product.name} →</Link></p>
  </div>
)}

            {/* Action Buttons */}
            <div className="product-actions">
              <button className="add-to-cart-btn">Add to Cart</button>
              <Link to="/menu" className="back-btn">Back to Menu</Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default ProductDetail;