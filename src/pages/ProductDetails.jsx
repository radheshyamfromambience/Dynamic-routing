import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import './details.css'

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await res.json();

        setProduct(data);

      } catch (err) {

        setError("Failed to load product");

      } finally {

        setLoading(false);

      }

    };

    fetchProduct();

  }, [id]);

  if (loading) return <h2 className="center">Loading product...</h2>;
  if (error) return <h2 className="center">{error}</h2>;

  return (

    <div className="details-container">

      <div className="image-box">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="details-content">

        <h2>{product.title}</h2>

        <p className="category">
          Category: {product.category}
        </p>

        <h3 className="price">₹{product.price}</h3>

        <p className="description">
          {product.description}
        </p>

        <button className="cart-btn">
          Add To Cart
        </button>

      </div>

    </div>

  );
}

export default ProductDetails;