import React, { useState } from 'react';

export default function Menu() {
  const categories = [
    'All',
    'North Indian',
    'South Indian',
    'Asian & Oriental',
    'Chinese',
    'Continental',
    'Italian',
    'Fast Food',
    'Beverages',
    'Desserts & Bakes',
    'Vegan Options'
  ];

  const [activeCategory, setActiveCategory] = useState('All');

  const menuItems = [
    // North Indian
    { name: 'Butter Chicken', price: '₹495', desc: 'Tender chicken in a rich, creamy tomato gravy with butter.', category: 'North Indian', tags: [] },
    { name: 'Paneer Tikka Masala', price: '₹425', desc: 'Spicy cottage cheese skewers cooked in butter gravy with onion shells.', category: 'North Indian', tags: ['veg'] },
    { name: 'Dal Makhani', price: '₹345', desc: 'Slow-cooked black lentils with cream and butter.', category: 'North Indian', tags: ['veg'] },
    
    // South Indian
    { name: 'Masala Dosa', price: '₹225', desc: 'Crispy rice crepe filled with potato masala, served with sambar and chutneys.', category: 'South Indian', tags: ['veg'] },
    { name: 'Idli Sambar', price: '₹145', desc: 'Soft steamed rice cakes served with hot sambar and coconut chutney.', category: 'South Indian', tags: ['veg'] },

    // Asian & Oriental
    { name: 'Thai Green Curry', price: '₹475', desc: 'Traditional coconut-based Thai curry with exotic vegetables and basil.', category: 'Asian & Oriental', tags: ['veg'] },
    { name: 'Dim Sum Basket', price: '₹325', desc: 'Steamed crystal dumplings with water chestnut and mixed greens.', category: 'Asian & Oriental', tags: ['veg'] },

    // Chinese
    { name: 'Chilli Chicken', price: '₹425', desc: 'Stir-fried chicken cubes with bell peppers, onions, and spicy soy sauce.', category: 'Chinese', tags: [] },
    { name: 'Veg Manchurian', price: '₹345', desc: 'Deep-fried vegetable balls in a tangy, spicy soy-based gravy.', category: 'Chinese', tags: ['veg'] },

    // Continental
    { name: 'Grilled Chicken Breast', price: '₹525', desc: 'Served with mushroom jus, mashed potatoes, and sautéed greens.', category: 'Continental', tags: [] },
    { name: 'Classic Fish & Chips', price: '₹495', desc: 'Beer-battered fish fillets served with tartar sauce and fries.', category: 'Continental', tags: [] },

    // Italian
    { name: 'Paneer Pizza', price: '₹465', desc: 'Wood-fired crust with marinara, fresh mozzarella, and marinated cottage cheese cubes.', category: 'Italian', tags: ['veg', 'favourite'] },
    { name: 'Margherita Pizza', price: '₹395', desc: 'Classic San Marzano tomato sauce, fresh mozzarella, and aromatic basil.', category: 'Italian', tags: ['veg'] },
    { name: 'Penne Alfredo', price: '₹425', desc: 'Penne pasta tossed in a rich, cheesy cream sauce with garlic.', category: 'Italian', tags: ['veg'] },

    // Fast Food
    { name: 'Peri Peri Fries', price: '₹195', desc: 'Crispy golden potato fries tossed in spicy peri-peri seasoning.', category: 'Fast Food', tags: ['veg', 'favourite'] },
    { name: 'Double Cheese Burger', price: '₹295', desc: 'Juicy vegetable patty with double cheddar, lettuce, and custom sauce.', category: 'Fast Food', tags: ['veg'] },

    // Beverages
    { name: 'Mango Tango', price: '₹225', desc: 'A refreshing blended mix of sweet mango pulp, orange juice, and a splash of soda.', category: 'Beverages', tags: ['veg', 'favourite'] },
    { name: 'Wild Sage Sour', price: '₹475', desc: 'Handcrafted signature cocktail infused with fresh sage and aromatic bitters.', category: 'Beverages', tags: [] },
    { name: 'Classic Mojito', price: '₹245', desc: 'Fresh mint leaves muddled with lime, sugar, and carbonated water.', category: 'Beverages', tags: ['veg'] },

    // Desserts
    { name: 'Warm Chocolate Brownie', price: '₹245', desc: 'Fudgy chocolate brownie served with vanilla ice cream and hot fudge.', category: 'Desserts & Bakes', tags: ['veg'] },
    { name: 'Wild Berry Cheesecake', price: '₹295', desc: 'Creamy cold set cheesecake with a compote of mixed forest berries.', category: 'Desserts & Bakes', tags: [] },

    // Vegan
    { name: 'Tofu Stir Fry', price: '₹395', desc: 'Pressed tofu sautéed with fresh broccoli, snow peas, and organic sesame sauce.', category: 'Vegan Options', tags: ['veg'] },
    { name: 'Garden Green Salad', price: '₹225', desc: 'Fresh handpicked organic greens, cherry tomatoes, and lemon vinaigrette.', category: 'Vegan Options', tags: ['veg'] }
  ];

  const filteredItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="page-wrapper menu-page">
      <div className="menu-header">
        <span className="eyebrow" style={{ color: 'var(--color-4)' }}>CURATED EXPERIENCE</span>
        <h1 className="title-l">Food & Drinks Menu</h1>
        <p className="paragraph-l" style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
          Explore our diverse range of cuisines, from classic North Indian curries to wood-fired Italian pizzas, hand-crafted mocktails, and fresh vegan options.
        </p>
      </div>

      <div className="menu-categories-nav">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`menu-nav-item ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredItems.map((item, idx) => (
          <div key={idx} className="menu-item">
            <div className="menu-item__header">
              <h3 className="menu-item__name">
                {item.name}
                <div style={{ display: 'inline-flex', gap: '0.5em', marginLeft: '0.8em' }}>
                  {item.tags.includes('veg') && (
                    <span className="menu-item__tag tag-veg">Veg</span>
                  )}
                  {item.tags.includes('favourite') && (
                    <span className="menu-item__tag tag-fav">Favourite</span>
                  )}
                </div>
              </h3>
              <span className="menu-item__price">{item.price}</span>
            </div>
            <p className="menu-item__description paragraph-m">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
