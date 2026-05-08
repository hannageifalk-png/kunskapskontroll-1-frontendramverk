import { useState } from 'react'
import { create } from "../api/productApi"
import { useNavigate } from "react-router-dom"

function CreateProductPage() {
    const [productData, setProductData] = useState({
        title: '',
        price: '',
        description: ''
    })

    const [error, setError] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const navigate = useNavigate()


    const handleChange = (e) => {
        const { name, value } = e.target
        setProductData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)
        if (!productData.title.trim() || Number(productData.price) <= 0 || !productData.description) {
            setError("All fields are required")
            return
        }

        setIsSubmitting(true)
        try {
            const newProduct = await create(productData)
            setProductData({ title: '', price: '', description: '' })
            navigate("/products")
        } catch (error) {
            setError(error.message || 'Failed to create product')
        } finally {
            setIsSubmitting(false)
        }
    }
    
    return (
        <div>
            <h1>Create Product</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input
                        name="title"
                        type="text"
                        value={productData.title}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Price</label>
                    <input
                        name="price"
                        type="number"
                        value={productData.price}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={productData.description}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit">Create</button>
            </form>
        </div>
    )
}

export default CreateProductPage