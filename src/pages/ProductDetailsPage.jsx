import { useParams, useNavigate} from "react-router-dom"
import { getById, remove } from "../api/productApi"
import { useState, useEffect } from "react"

function ProductDetailsPage() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [product, setProduct] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const product = await getById(id)
                setProduct(product)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchProduct()
    }, [id])

    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            setIsDeleting(true)
            try {
                await remove(id)
                navigate("/products")
            } catch (err) {
                setError(err.message)
            } finally {
                setIsDeleting(false)
            }
        }
    }

    if (loading) return <p>Loading...</p>
    if (error) return <p>Error: {error}</p>

    return (
        <div>
            <h1>{product.title}</h1>
            <p>Price: ${product.price}</p>
            <p>{product.description}</p>

            <button onClick={() => navigate(`/products/${id}/edit`)}>Edit</button>

            <button onClick={handleDelete} disabled={isDeleting}>
                {isDeleting ? "Deleting..." : "Delete"}
            </button>

        </div>
    );
}

export default ProductDetailsPage;
