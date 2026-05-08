import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getById, update } from "../api/productApi";

function EditProductPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const productData = await getById(id);
                setProduct(productData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await update(id, product);
            navigate(`/products/${id}`);
        } catch (error) {
            setError(error.message || 'Failed to update product');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
         <div>
            <h1>Update Product</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input
                        name="title"
                        type="text"
                        value={product.title}
                        onChange={e => setProduct({ ...product, title: e.target.value })}
                    />
                </div>

            <div>
                <label>Price</label>
                <input
                    name="price"
                    type="number"
                    value={product.price}
                    onChange={e => setProduct({ ...product, price: Number(e.target.value) })}
                    />
            </div>

           <div>
               <label>Description</label>
               <textarea
                   name="description"
                   value={product.description}
                   onChange={e => setProduct({ ...product, description: e.target.value })}
                   />
           </div>

           <button type="submit" disabled={isSubmitting}>
               {isSubmitting ? 'Updating...' : 'Update Product'}
           </button>
       </form>
    </div>
    )
}

export default EditProductPage;
