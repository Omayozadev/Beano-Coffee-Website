import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { products } from './products';
import './CustomizeDrink.css';

function CustomizeDrink() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  // Customization state (set allows this choices to update to another one when user
  //  clicks on it, options here are the default options users will find in the page)
  const [customization, setCustomization] = useState({
    size: 'Medium',
    milk: 'Whole Milk',
    sweetness: 'Regular',
    temperature: 'Hot',
    extras: [],
    flavors: []
  });

  // for product Pricing
  const basePrice = parseFloat(product?.price.replace('£', '') || 0);
  const [totalPrice, setTotalPrice] = useState(basePrice); 

  // Options 
  const sizes = ['Small', 'Medium', 'Large'];
  const milkOptions = ['Whole Milk', 'Oat Milk', 'Almond Milk', 'Soy Milk', 'Coconut Milk'];
  const sweetnessLevels = ['None', 'Light', 'Regular', 'Extra'];
  const temperatures = ['Hot', 'Iced', 'Blended'];
  const extrasOptions = [
    { name: 'Extra Shot', price: 0.50 },
    { name: 'Whipped Cream', price: 0.30 },
    { name: 'Caramel Drizzle', price: 0.40 },
    { name: 'Cinnamon', price: 0.20 }
  ];
  const flavorOptions = [
    { name: 'Vanilla', price: 0.50 },
    { name: 'Hazelnut', price: 0.50 },
    { name: 'Caramel', price: 0.50 },
    { name: 'Mocha', price: 0.50 }
  ];

  // Handle changes
  const handleSizeChange = (size) => {
    setCustomization({ ...customization, size });
    updatePrice(size);
  };

  const updatePrice = (size) => {
    let newPrice = basePrice;
    if (size === 'Small') newPrice -= 0.50;
    if (size === 'Large') newPrice += 0.50;
    
    // Add extras
    customization.extras.forEach(extra => {
      const item = extrasOptions.find(e => e.name === extra);
      if (item) newPrice += item.price;
    });
    
    // Add flavors
    customization.flavors.forEach(flavor => {
      const item = flavorOptions.find(f => f.name === flavor);
      if (item) newPrice += item.price;
    });
    
    setTotalPrice(newPrice.toFixed(2));
  };


//   If extra is already selected → remove it
// If not selected → add it
// Then recalculate total price

  const toggleExtra = (extraName) => {
    const extras = customization.extras.includes(extraName)
      ? customization.extras.filter(e => e !== extraName)
      : [...customization.extras, extraName];
    
    setCustomization({ ...customization, extras });
    calculateTotal(extras, customization.flavors);
  };

  const toggleFlavor = (flavorName) => {
    const flavors = customization.flavors.includes(flavorName)
      ? customization.flavors.filter(f => f !== flavorName)
      : [...customization.flavors, flavorName];
    
    setCustomization({ ...customization, flavors });
    calculateTotal(customization.extras, flavors);
  };

  const calculateTotal = (extras, flavors) => {
    let newPrice = basePrice;
    
    if (customization.size === 'Small') newPrice -= 0.50;
    if (customization.size === 'Large') newPrice += 0.50;
    
    extras.forEach(extra => {
      const item = extrasOptions.find(e => e.name === extra);
      if (item) newPrice += item.price;
    });
    
    flavors.forEach(flavor => {
      const item = flavorOptions.find(f => f.name === flavor);
      if (item) newPrice += item.price;
    });
    
    setTotalPrice(newPrice.toFixed(2));
  };

  const handleAddToCart = () => {
    console.log('Adding to cart:', { product, customization, totalPrice });
    // Add your cart logic here
    alert(`Added customized ${product.name} to cart!`);
    navigate('/menu');
  };

  if (!product) {
    return (
      <div className="product-not-found">
        <h1>Product Not Found</h1>
        <Link to="/menu">Back to Menu</Link>
      </div>
    );
  }

  return (
    <div className="customize-page">
      <section className="customize-header">
        <h1>Customize Your {product.name}</h1>
        <p>Make it exactly how you like it</p>
      </section>

      <section className="customize-content">
        <div className="customize-container">
          
          {/* Product Preview */}
          <div className="product-preview">
            <img src={product.image} alt={product.name} />
            <h2>{product.name}</h2>
            <p className="current-price">£{totalPrice}</p>
          </div>

          {/* Customization Options */}
          <div className="customization-options">
            
            {/* Size */}
            <div className="option-group">
              <h3>Size</h3>
              <div className="option-buttons">
                {sizes.map(size => (
                  <button
                    key={size}
                    className={`option-btn ${customization.size === size ? 'active' : ''}`}
                    onClick={() => handleSizeChange(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Milk Type */}
            <div className="option-group">
              <h3>Milk Type</h3>
              <div className="option-buttons">
                {milkOptions.map(milk => (
                  <button
                    key={milk}
                    className={`option-btn ${customization.milk === milk ? 'active' : ''}`}
                    onClick={() => setCustomization({ ...customization, milk })}
                  >
                    {milk}
                  </button>
                ))}
              </div>
            </div>

            {/* Sweetness */}
            <div className="option-group">
              <h3>Sweetness Level</h3>
              <div className="option-buttons">
                {sweetnessLevels.map(level => (
                  <button
                    key={level}
                    className={`option-btn ${customization.sweetness === level ? 'active' : ''}`}
                    onClick={() => setCustomization({ ...customization, sweetness: level })}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Temperature */}
            <div className="option-group">
              <h3>Temperature</h3>
              <div className="option-buttons">
                {temperatures.map(temp => (
                  <button
                    key={temp}
                    className={`option-btn ${customization.temperature === temp ? 'active' : ''}`}
                    onClick={() => setCustomization({ ...customization, temperature: temp })}
                  >
                    {temp}
                  </button>
                ))}
              </div>
            </div>

            {/* Extras */}
            <div className="option-group">
              <h3>Extras (Select Multiple)</h3>
              <div className="option-checkboxes">
                {extrasOptions.map(extra => (
                  <label key={extra.name} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={customization.extras.includes(extra.name)}
                      onChange={() => toggleExtra(extra.name)}
                    />
                    <span>{extra.name} (+£{extra.price.toFixed(2)})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Flavor Shots */}
            <div className="option-group">
              <h3>Flavor Shots (Select Multiple)</h3>
              <div className="option-checkboxes">
                {flavorOptions.map(flavor => (
                  <label key={flavor.name} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={customization.flavors.includes(flavor.name)}
                      onChange={() => toggleFlavor(flavor.name)}
                    />
                    <span>{flavor.name} (+£{flavor.price.toFixed(2)})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="customize-actions">
              <button className="add-custom-cart-btn" onClick={handleAddToCart}>
                Add to Cart - £{totalPrice}
              </button>
              <Link to={`/product/${id}`} className="cancel-btn">Cancel</Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default CustomizeDrink;