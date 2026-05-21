import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { createProduct, getCategories } from "../services/api";

function ProductForm({ onProductCreated }) {

    const [product, setProduct] = useState({
        name: "",
        price: "",
        stock: "",
        categoryName: ""
    });

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await getCategories();
            setCategories(response.data);
        } catch (error) {
            console.error("Error fetching categories", error);
        }
    };

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await createProduct({
                name: product.name,
                price: Number(product.price),
                stock: Number(product.stock),
                categoryName: product.categoryName   // ✅ FIXED
            });

            toast.success("Product created successfully");

            setProduct({
                name: "",
                price: "",
                stock: "",
                categoryName: ""
            });

            onProductCreated();

        } catch (error) {
            console.error("Error creating product", error);
            toast.error("Error creating product");
        }
    };

    return (
        <div>
            <h2>Add Product</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={product.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={product.price}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="stock"
                    placeholder="Stock"
                    value={product.stock}
                    onChange={handleChange}
                    required
                />

                <select
                    name="categoryName"
                    value={product.categoryName}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Category</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.name}>
                            {category.name}
                        </option>
                    ))}
                </select>

                <button type="submit">Add Product</button>

            </form>
        </div>
    );
}

export default ProductForm;