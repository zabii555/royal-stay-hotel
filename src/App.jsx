import { useMemo, useState, useEffect } from 'react'
import './index.css'

const dishes = [
  { id: 1, name: 'Signature Seafood Paella', description: 'Saffron rice with prawns, mussels & chorizo.', price: '₹1299', image: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=600&h=400&fit=crop' },
  { id: 2, name: 'Charred Ribeye Steak', description: 'Perfectly seared ribeye with herb butter.', price: '₹1799', image: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=600&h=400&fit=crop' },
  { id: 3, name: 'Truffle Mushroom Risotto', description: 'Creamy arborio rice with black truffle.', price: '₹1199', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&h=400&fit=crop' },
  { id: 4, name: 'Sushi Deluxe Platter', description: 'Fresh salmon, tuna, and chef-special nigiri.', price: '₹1499', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop' },
  { id: 5, name: 'Heritage Butter Chicken', description: 'Rich tomato gravy with tender chicken.', price: '₹1099', image: 'https://media.istockphoto.com/id/2253571767/photo/indian-curry-with-naan-bread-dark-grey-background-close-up-top-view.webp?a=1&b=1&s=612x612&w=0&k=20&c=e4Usdoqbyt5Hf6IyqXm_ylOXecn0X6kwxPxiktzKnPo=' },
  { id: 6, name: 'Coastal Lobster Thermidor', description: 'Lobster baked in creamy mustard sauce.', price: '₹2199', image: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=600&h=400&fit=crop' },
  { id: 7, name: 'Garden Burrata Salad', description: 'Creamy burrata with heirloom tomatoes.', price: '₹899', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop' },
  { id: 8, name: 'Classic Margherita Pizza', description: 'Wood-fired pizza with fresh basil and mozzarella.', price: '₹799', image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&h=400&fit=crop' },
  { id: 9, name: 'Spiced Lamb Chops', description: 'Juicy lamb chops glazed with herbs and spices.', price: '₹1399', image: 'https://images.unsplash.com/photo-1734987052573-0fbe611842ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U3BpY2VkJTIwTGFtYiUyMENob3BzfGVufDB8fDB8fHww' },
  { id: 10, name: 'Pan-Seared Sea Bass', description: 'Citrus butter sea bass with seasonal greens.', price: '₹1299', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&h=400&fit=crop' },
  { id: 11, name: 'Woodland Mushroom Tart', description: 'Flaky tart with goat cheese and wild mushrooms.', price: '₹949', image: 'https://media.istockphoto.com/id/2213061401/photo/savory-mushroom-tartlets-with-creamy-filling-on-rustic-wooden-tray.webp?a=1&b=1&s=612x612&w=0&k=20&c=xn1zp5wo3MqH3f0NpAc-MjFvRnLKZzQwCS07_5gLJYQ=' },
  { id: 12, name: 'Thai Green Curry', description: 'Aromatic coconut curry with jasmine rice.', price: '₹999', image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&h=400&fit=crop' },
  { id: 13, name: 'Gourmet Cheese Platter', description: 'Selection of imported cheese and artisanal crackers.', price: '₹649', image: 'https://media.istockphoto.com/id/1052365970/photo/assorted-cheeses-fruits-nuts-platter.webp?a=1&b=1&s=612x612&w=0&k=20&c=mzvW2TDCVYWmNSPUtFVw23JmK190u8aIApx1TP6tLbs=' },
  { id: 14, name: 'Crispy Tempura Roll', description: 'Shrimp and vegetable tempura with spicy mayo.', price: '₹899', image: 'https://images.unsplash.com/photo-1617196035154-1e7e6e28b0db?w=600&h=400&fit=crop' },
  { id: 15, name: 'Tandoori Paneer Platter', description: 'Smoky paneer tikka with mint chutney.', price: '₹799', image: 'https://media.istockphoto.com/id/2148435560/photo/full-frame-image-of-tikka-momos-served-with-tandoori-and-tikka-curry-gravy-street-food.webp?a=1&b=1&s=612x612&w=0&k=20&c=rtkfLBJFf8aPL3eLqTgWym7B0B-c4IU7osCxc5mBtEY=' },
  { id: 16, name: 'Chocolate Lava Cake', description: 'Warm molten chocolate cake with vanilla cream.', price: '₹599', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=400&fit=crop' },
  { id: 17, name: 'Mediterranean Mezze Board', description: 'Hummus, olives, falafel, and pita.', price: '₹799', image: 'https://images.unsplash.com/photo-1547573854-74d2a71d0826?w=600&h=400&fit=crop' },
  { id: 18, name: 'Cajun Seafood Platter', description: 'Spicy prawns, calamari, and crab served hot.', price: '₹1599', image: 'https://images.unsplash.com/photo-1519351635902-7c60d09cb2ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Q2FqdW4lMjBTZWFmb29kJTIwUGxhdHRlcnxlbnwwfHwwfHx8MA%3D%3D' },
  { id: 19, name: 'Creamy Chocolate Mousse', description: 'Silky chocolate mousse with berry compote.', price: '₹549', image: 'https://images.unsplash.com/photo-1770376696443-336413d581b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fENyZWFteSUyMENob2NvbGF0ZSUyME1vdXNzZXxlbnwwfHwwfHx8MA%3D%3D' },
]

const customers = [
  { id: 1, name: 'Ayesha Khan', title: 'Food Blogger', photo: 'https://randomuser.me/api/portraits/women/44.jpg', quote: 'The ambiance, service, and food were next level. This hotel dining experience is unforgettable.', rating: 5 },
  { id: 2, name: 'Ravi Sharma', title: 'Frequent Traveler', photo: 'https://randomuser.me/api/portraits/men/32.jpg', quote: 'Perfect blend of luxury and comfort. Every dish felt specially curated for guests.', rating: 5 },
  { id: 3, name: 'Nisha Patel', title: 'Event Planner', photo: 'https://randomuser.me/api/portraits/women/68.jpg', quote: 'Elegant presentation, delicious flavors, and quick service. Highly recommended for family celebrations.', rating: 5 },
  { id: 4, name: 'Amit Verma', title: 'Corporate Guest', photo: 'https://randomuser.me/api/portraits/men/21.jpg', quote: 'Best hotel restaurant I have visited. The chef created a truly memorable dinner.', rating: 5 },
]

const galleryPhotos = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop',
]

export default function App() {
  const [searchText, setSearchText] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  // Debounce search for better performance
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchText])

  const filteredDishes = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()
    if (!query) return dishes
    return dishes.filter((dish) => {
      return (
        dish.name.toLowerCase().includes(query) ||
        dish.description.toLowerCase().includes(query)
      )
    })
  }, [debouncedSearch])

  const handleSearch = (event) => {
    event.preventDefault()
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-overlay" />
        <nav className="navbar">
          <div className="brand">
            <span className="brand-icon">🍽️</span>
            Royal Stay
          </div>
          <ul>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#footer">Contact</a></li>
          </ul>
        </nav>

        <div className="hero-content">
          <span className="eyebrow">✦ Luxury hotel dining experience ✦</span>
          <h1>Welcome to the best hotel <span className="gradient-text">restaurant</span> in town</h1>
          <p>
            Experience culinary excellence with our premium dishes, crafted by world-class chefs.
          </p>

          <form className="search-bar" onSubmit={handleSearch}>
            <div className="search-wrapper">
              <i className="search-icon">🔍</i>
              <input
                type="search"
                aria-label="Search dishes"
                placeholder="Search 20 delicious dishes..."
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
              />
              {searchText && (
                <button type="button" className="clear-search" onClick={() => setSearchText('')}>
                  ✕
                </button>
              )}
            </div>
            <button type="submit">Search</button>
          </form>

          <div className="hero-pill-list">
            <span>🍽️ 20 Signature Dishes</span>
            <span>👨‍🍳 25+ Chef Specials</span>
            <span>😊 1500+ Happy Guests</span>
          </div>
        </div>
      </header>

      <main>
        <section className="section cards-summary">
          <div className="summary-card">
            <div className="summary-icon">🚀</div>
            <h3>Fast Online Ordering</h3>
            <p>Choose your favorite dish and place your order in seconds. Instant confirmation for a seamless experience.</p>
          </div>
          <div className="summary-card">
            <div className="summary-icon">👨‍🍳</div>
            <h3>Chef’s Favorite Picks</h3>
            <p>Discover curated signature dishes crafted by our head chef for unforgettable taste and presentation.</p>
          </div>
          <div className="summary-card">
            <div className="summary-icon">⭐</div>
            <h3>Exclusive Guest Reviews</h3>
            <p>Real guest reviews highlight the quality, service, and luxurious atmosphere of our restaurant.</p>
          </div>
        </section>

        <section className="section section-menu" id="menu">
          <div className="section-heading">
            <span>🍽️ Delicious Menu</span>
            <h2>Explore <span className="gradient-text">20 Signature Dishes</span></h2>
            <p>Search by name or flavor to find the perfect meal for your hotel stay.</p>
          </div>

          <div className="dish-grid">
            {filteredDishes.length ? (
              filteredDishes.map((dish, index) => (
                <article key={dish.id} className="dish-card" style={{ animationDelay: `${index * 0.05}s` }}>
                  <div className="dish-image" style={{ backgroundImage: `url(${dish.image})` }} />
                  <div className="dish-badge">{dish.price}</div>
                  <div className="dish-body">
                    <h3>{dish.name}</h3>
                    <p>{dish.description}</p>
                    <div className="dish-footer">
                      <span className="dish-price">{dish.price}</span>
                      <button className="order-btn">Order Now →</button>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <span>🍽️</span>
                <h3>No dishes found</h3>
                <p>Try searching for something else like "chicken", "seafood", or "chocolate"</p>
              </div>
            )}
          </div>
        </section>

        <section className="section section-gallery" id="gallery">
          <div className="section-heading">
            <span>📸 Visual Experience</span>
            <h2>Hotel, Food & <span className="gradient-text">Guest Moments</span></h2>
          </div>
          <div className="gallery-grid">
            {galleryPhotos.map((src, index) => (
              <div key={index} className="gallery-photo" style={{ backgroundImage: `url(${src})`, animationDelay: `${index * 0.05}s` }}>
                <div className="gallery-overlay">
                  <span>🔍 View</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section section-reviews" id="reviews">
          <div className="section-heading">
            <span>⭐ Guest Reviews</span>
            <h2>What <span className="gradient-text">customers</span> are saying</h2>
            <p>Elegant dining with warm hospitality and memorable flavors, praised by guests from every stay.</p>
          </div>

          <div className="reviews-grid">
            {customers.map((customer, index) => (
              <article key={customer.id} className="review-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="review-top">
                  <div className="avatar" style={{ backgroundImage: `url(${customer.photo})` }} />
                  <div>
                    <h3>{customer.name}</h3>
                    <p>{customer.title}</p>
                  </div>
                </div>
                <div className="review-stars">{"★".repeat(customer.rating)}{"☆".repeat(5 - customer.rating)}</div>
                <p className="review-quote">“{customer.quote}”</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer" id="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>🍽️ Royal Stay Hotel</h2>
            <p>Luxury dining and hospitality crafted for every guest. Reserve a table or order from our menu now.</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Contact</h4>
              <p>+91 98765 43210</p>
              <p>info@royalstayhotel.com</p>
            </div>
            <div>
              <h4>Hours</h4>
              <p>Mon - Sun: 7:00 AM - 11:00 PM</p>
              <p>Room service available 24/7</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Royal Stay Hotel. Designed for exceptional dining experiences.</p>
          <div className="social-row">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}