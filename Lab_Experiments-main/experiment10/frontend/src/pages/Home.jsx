import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (productId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    addToCart(productId);
  };

  return (
    <div className="main-content">
      <section className="hero-section">
        <h1>Welcome to E-Shop</h1>
        <p>Discover the latest technology and fashion trends with our curated collection of premium products.</p>
        <button className="btn-primary" style={{width: 'auto', padding: '1rem 2.5rem'}} onClick={() => window.scrollTo(0, 800)}>
          Shop Now
        </button>
      </section>

      <h2 style={{fontSize: '2rem', marginBottom: '3rem', textAlign: 'center'}}>Featured Products</h2>
      
      <div className="products-grid">
        {products.length > 0 ? (
          products.map(product => (
            <div key={product._id} className="product-card card-shadow">
              <img src={product.imageUrl} alt={product.name} />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="description">{product.description}</p>
                <div style={{marginTop: 'auto'}}>
                  <p className="price">₹{product.price.toLocaleString('en-IN')}</p>
                  <button onClick={() => handleAddToCart(product._id)} className="btn-primary">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p style={{gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-muted)'}}>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
