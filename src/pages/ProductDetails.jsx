
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <h2 className="message">Loading...</h2>;
  if (error) return <h2 className="message">{error}</h2>;

  return (
    <div className="details-container">
      <img src={product.image} alt={product.title} />

      <div className="details-content">
        <h1>{product.title}</h1>

        <p className="category">
          Category: {product.category}
        </p>

        <h2 className="price">${product.price.toFixed(2)}</h2>

        <p>⭐ {product.rating?.rate || "N/A"} / 5</p>

        <h3>Description</h3>
        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <Link to="/" className="back-link">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default ProductDetails;
