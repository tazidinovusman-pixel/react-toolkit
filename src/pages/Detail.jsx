import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useState } from 'react';
// import './Detail.css';

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.product);

  const product = items.find((p) => p.id === Number(id));
  const [activeImage, setActiveImage] = useState(0); // индекс активного изображения

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="detail">
      <button className="back-btn" onClick={() => navigate(-1)}>⬅ Back</button>

      <div className="detail-card">
        {/* Галерея изображений */}
        <div className="detail-gallery">
          <div className="main-image">
            <img src={product.images[activeImage]} alt={product.title} />
          </div>
          <div className="thumbnails">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.title} ${index + 1}`}
                className={index === activeImage ? 'thumb active' : 'thumb'}
                onClick={() => setActiveImage(index)}
              />
            ))}
          </div>
        </div>

        {/* Информация о продукте */}
        <div className="detail-info">
          <h1>{product.title}</h1>
          <p className="category">{product.category.name}</p>
          <p className="desc">{product.description}</p>
          <div className="bottom">
            <span className="price">${product.price}</span>
            <button className="buy">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;