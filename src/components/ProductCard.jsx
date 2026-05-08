import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <Link to={`/products/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div className="product-card">
                <h2>{product.title}</h2>
                <p>Price: ${product.price}</p>
            </div>
        </Link>
    );
}

export default ProductCard;