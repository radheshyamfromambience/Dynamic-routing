import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import './Home.css'

function Home() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();

        setProducts(data);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

  }, []);

  if (loading) return <h2 className="center">Loading products...</h2>;
  if (error) return <h2 className="center">{error}</h2>;

  return (

    <div className="container">

      <h1 className="title">Our Products</h1>

      <div className="product-grid">

        {products.map((product) => (

          <div className="product-card" key={product.id}>

            <img
              src={product.image}
              alt={product.title}
              className="product-img"
            />

            <h3 className="product-title">
              {product.title.substring(0, 40)}...
            </h3>

            <p className="price">₹{product.price}</p>

            <Link
              to={`/product/${product.id}`}
              className="details-btn"
            >
              View Details
            </Link>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Home;