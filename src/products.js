// src/products.js
export const products = [
  // BEVERAGES (3 products)
  {
    id: 1,
    name: "Cappuccino",
    category: "beverages",
    price: "£4.20",
    description: "Classic Italian coffee with velvety steamed milk and a thick layer of foam",
    image: "/images/Cappucino.png",
    ingredients: ["Espresso", "Steamed Milk", "Milk Foam"],
    allergens: ["Dairy"]
  },
  {
    id: 2,
    name: "Latte",
    category: "beverages",
    price: "£4.00",
    description: "Smooth and creamy espresso with perfectly steamed milk",
    image: "/images/Latte.png",
    ingredients: ["Espresso", "Steamed Milk"],
    allergens: ["Dairy"]
  },
  {
    id: 3,
    name: "Mocha",
    category: "beverages",
    price: "£4.50",
    description: "Rich espresso blended with chocolate and steamed milk",
    image: "/images/Mocha.png",
    ingredients: ["Espresso", "Chocolate Syrup", "Steamed Milk", "Whipped Cream"],
    allergens: ["Dairy"]
  },

 
    // TREATS (3 products)
{
  id: 4,
  name: "Matcha Cookie",
  category: "treats",
  price: "£2.80",
  description: "Delicate cookie infused with premium matcha green tea",
  image: "/images/matchacookie.png", 
  ingredients: ["Flour", "Matcha Powder", "Butter", "Sugar", "Eggs"],
  allergens: ["Gluten", "Dairy", "Eggs"]
},
{
  id: 5,
  name: "Red Velvet Cookie",
  category: "treats",
  price: "£2.80",
  description: "Soft and chewy red velvet cookie with cream cheese chips",
  image: "/images/velvetcookie.png", 
  ingredients: ["Flour", "Cocoa Powder", "Cream Cheese", "Butter", "Sugar"],
  allergens: ["Gluten", "Dairy", "Eggs"]
},
{
  id: 6,
  name: "Chocolate Cookie",
  category: "treats",
  price: "£2.50",
  description: "Classic chocolate cookie loaded with chocolate chips",
  image: "/images/Chocolatecookie.png", 
  ingredients: ["Flour", "Chocolate Chips", "Butter", "Sugar", "Eggs"],
  allergens: ["Gluten", "Dairy", "Eggs"]
},

  // COMBO MEALS (9 combinations: 3 beverages × 3 treats)
  {
    id: 7,
    name: "Cappuccino + Matcha Cookie",
    category: "combos",
    price: "£6.50",
    description: "Classic cappuccino paired with matcha cookie",
    image: "/images/capmatch1.png",
    includes: ["Cappuccino", "Matcha Cookie"],
    allergens: ["Dairy", "Gluten", "Eggs"],
    savings: "Save £0.50"
  },
  {
    id: 8,
    name: "Cappuccino + Red Velvet Cookie",
    category: "combos",
    price: "£6.50",
    description: "Classic cappuccino paired with red velvet cookie",
    image: "/images/capvelvet.png",
    includes: ["Cappuccino", "Red Velvet Cookie"],
    allergens: ["Dairy", "Gluten", "Eggs"],
    savings: "Save £0.50"
  },
  {
    id: 9,
    name: "Cappuccino + Chocolate Cookie",
    category: "combos",
    price: "£6.30",
    description: "Classic cappuccino paired with chocolate cookie",
    image: "/images/capchoco.png",
    includes: ["Cappuccino", "Chocolate Cookie"],
    allergens: ["Dairy", "Gluten", "Eggs"],
    savings: "Save £0.40"
  },
  {
    id: 10,
    name: "Latte + Matcha Cookie",
    category: "combos",
    price: "£7.30",
    description: "Smooth latte paired with matcha cookie",
    image: "/images/latmat.png",
    includes: ["Latte", "Matcha Cookie"],
    allergens: ["Dairy", "Gluten", "Eggs"],
    savings: "Save £0.50"
  },
  {
    id: 11,
    name: "Latte + Red Velvet Cookie",
    category: "combos",
    price: "£6.30",
    description: "Smooth latte paired with red velvet cookie",
    image: "/images/latvelvet.png",
    includes: ["Latte", "Red Velvet Cookie"],
    allergens: ["Dairy", "Gluten", "Eggs"],
    savings: "Save £0.50"
  },
  {
    id: 12,
    name: "Latte + Chocolate Cookie",
    category: "combos",
    price: "£6.10",
    description: "Smooth latte paired with chocolate cookie",
    image: "/images/latchoco.png",
    includes: ["Latte", "Chocolate Cookie"],
    allergens: ["Dairy", "Gluten", "Eggs"],
    savings: "Save £0.40"
  },
  {
    id: 13,
    name: "Mocha + Matcha Cookie",
    category: "combos",
    price: "£6.80",
    description: "Rich mocha paired with matcha cookie",
    image: "/images/mochmatcha.png",
    includes: ["Mocha", "Matcha Cookie"],
    allergens: ["Dairy", "Gluten", "Eggs"],
    savings: "Save £0.50"
  },
  {
    id: 14,
    name: "Mocha + Red Velvet Cookie",
    category: "combos",
    price: "£6.80",
    description: "Rich mocha paired with red velvet cookie",
    image: "/images/mocvelvet.png",
    includes: ["Mocha", "Red Velvet Cookie"],
    allergens: ["Dairy", "Gluten", "Eggs"],
    savings: "Save £0.50"
  },
  {
    id: 15,
    name: "Mocha + Chocolate Cookie",
    category: "combos",
    price: "£6.60",
    description: "Rich mocha paired with chocolate cookie - the ultimate chocolate experience",
    image: "/images/mochchoco.png",
    includes: ["Mocha", "Chocolate Cookie"],
    allergens: ["Dairy", "Gluten", "Eggs"],
    savings: "Save £0.40"
  }
];