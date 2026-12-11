
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5002/api/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.log("Error:", error));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    const index = cart.findIndex((item) => item._id === id);
    if (index !== -1) {
      setCart(cart.filter((item, i) => i !== index));
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app">
      <h1>Mini E-commerce Store</h1>

      <h2>Products</h2>
      <div className="products">
        {products.map((product) => (
          <div className="product-card" key={product._id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
        {products.length === 0 && <p>No products available yet.</p>}
      </div>

      <h2>Shopping Cart</h2>
      {cart.map((item, index) => (
        <div className="cart-item" key={`${item._id}-${index}`}>
          <span>{item.name} - ₹{item.price}</span>
          <button onClick={() => removeFromCart(item._id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default App;
