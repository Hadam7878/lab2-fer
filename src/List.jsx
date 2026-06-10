// ProductList.jsx
import  { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const Products = [
  { id: 1, name: "Product 1", price: 29.99, status: "In Stock", img: "/fire.jpg" },
  { id: 2, name: "Product 2", price: 49.99, status: "In Stock", img: "/Lucas.jpg" },
  { id: 3, name: "Product 3", price: 19.99, status: "In Stock", img: "/Toystory.jpg" },
  { id: 4, name: "Product 4", price: 39.99, status: "In Stock", img: "/Dinasour.webp" },
  { id: 5, name: "Product 5", price: 59.99, status: "In Stock", img: "/totoro.avif" },
  { id: 6, name: "Product 6", price: 24.99, status: "In Stock", img: "/icons.svg" }
];

function ProductList() {
  const [products, setProducts] = useState(Products);
  const [cart, setCart] = useState([]);
  const [cartQuantity, setCartQuantity] = useState(0);

  const handleAddToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setCart([...cart, product]);
      setCartQuantity(cartQuantity + 1);
      
      setProducts(products.map(p => p.id === productId ? {...p, added: true} : p));
    }
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">Product List</h2>
      <div className="row">
        {products.map(product => (
          <div key={product.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <img src={product.img} className="card-img-top" alt={product.name} style={{height:'200px', objectFit:'cover'}} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">Price: ${product.price.toFixed(2)}</p>
                <p className="card-text">Status: {product.status}</p>
                <button 
                  className={`btn ${product.added ? 'btn-success' : 'btn-primary'} mt-auto`} 
                  disabled={product.added} 
                  onClick={() => handleAddToCart(product.id)}
                >
                  {product.added ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary mt-4">
        <h5>Shopping Cart: {cartQuantity} items</h5>
      </div>
    </div>
  );
}

export default ProductList;