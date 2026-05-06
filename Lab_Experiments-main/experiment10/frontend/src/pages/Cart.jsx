import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="main-content" style={{textAlign: 'center', marginTop: '10rem'}}>
        <h2 style={{fontSize: '3rem', fontWeight: '800'}}>Your cart is empty</h2>
        <p style={{color: 'var(--text-muted)', marginTop: '1rem', fontSize: '1.2rem'}}>Looks like you haven't added anything yet.</p>
      </div>
    );
  }

  const total = cart.items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="main-content">
      <h2 style={{fontSize: '2.5rem', marginBottom: '2rem'}}>Your Cart</h2>
      <div className="cart-items card-shadow">
        {cart.items.map(item => (
          <div key={item._id} className="cart-item">
            <img src={item.product.imageUrl} alt={item.product.name} />
            <div className="cart-details">
              <h4>{item.product.name}</h4>
              <p style={{color: 'var(--text-muted)'}}>Quantity: {item.quantity}</p>
              <p style={{fontSize: '1.2rem', fontWeight: '700', marginTop: '0.5rem'}}>₹{item.product.price.toLocaleString('en-IN')}</p>
            </div>
            <button onClick={() => removeFromCart(item.product._id)} className="btn-danger">Remove</button>
          </div>
        ))}
      </div>
      <div className="cart-total card-shadow">
        <h3>Total: ₹{total.toLocaleString('en-IN')}</h3>
        <button className="btn-primary" style={{marginTop: '1.5rem', width: 'auto', padding: '1rem 3rem'}}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
