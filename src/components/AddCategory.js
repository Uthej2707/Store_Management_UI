import React, { useState } from "react";
import { createCategory } from "../services/api";

function AddCategory({ onCategoryAdded }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            setError("Category name is required");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const newCategory = {
                name: name.trim(),
                description: description.trim()
            };

            await createCategory(newCategory);

            setName("");
            setDescription("");

            onCategoryAdded();

        } catch (error) {
            console.error("Error creating category", error);
            setError("Failed to create category");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-card">
            <h2>Add Category</h2>

            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit} className="category-form">
                <input
                    type="text"
                    placeholder="Category Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Adding..." : "Add Category"}
                </button>
            </form>
        </div>
    );
}

export default AddCategory;