import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchProducts } from './store/productSlice';
import { useNavigate } from 'react-router-dom';
import './App.css';

const App = () => {
  const { items, loading } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return <div className="loader"><h1>Loading....</h1></div>;
  }

  return (
    <div className="container">
      <h1>Our Products</h1>
      <div className="product-grid">
        {items.map((product) => (
          <div
            key={product.id}
            className="card"
            onClick={() => navigate(`/detail/${product.id}`)} // Переход на деталь
          >
            <div className="card-image-wrapper">
              <img src={product.images[0]} alt={product.title} className="card-image" />
              <span className="badge">Best Seller</span>
            </div>
            <div className="card-content">
              <h2 className="card-title">{product.title}</h2>
              <p className="card-subtitle">{product.category.name}</p>
              <p className="card-description">{product.description.slice(0, 80)}...</p>
              <div className="card-footer">
                <span className="price">${product.price}</span>
                <button className="buy-button">
                  Buy Now <span className="arrow">↗</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;