import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
    getCategories,
    updateCategory,
    deleteCategory
} from "../services/api";
import AddCategory from "./AddCategory";

function CategoryList() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editDescription, setEditDescription] = useState("");

    // ✅ Role-based access
    const role = localStorage.getItem("role");
    const isAdmin = role === "ROLE_ADMIN";

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const response = await getCategories();
            setCategories(response.data);
        } catch (error) {
            console.error("Error fetching categories", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryAdded = async () => {
        await fetchCategories();
        setMessage("Category added successfully");
        setTimeout(() => setMessage(""), 3000);
    };

    const handleEdit = (cat) => {
        setEditingId(cat.id);
        setEditName(cat.name);
        setEditDescription(cat.description || "");
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditName("");
        setEditDescription("");
    };

    const handleUpdate = async (id) => {
        if (!editName.trim()) {
            toast.error("Category name is required");
            return;
        }

        try {
            const updatedCategory = {
                name: editName.trim(),
                description: editDescription.trim()
            };

            await updateCategory(id, updatedCategory);

            setEditingId(null);
            setEditName("");
            setEditDescription("");

            await fetchCategories();

            setMessage("Category updated successfully");
            setTimeout(() => setMessage(""), 3000);

        } catch (error) {
            console.error("Error updating category", error);
            toast.error("Failed to update category");
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await deleteCategory(id);
            await fetchCategories();

            setMessage("Category deleted successfully");
            setTimeout(() => setMessage(""), 3000);

        } catch (error) {
            console.error("Error deleting category", error);
            toast.error ("Failed to delete category");
        }
    };

    return (
        <div className="page-container">
            <h1>Store Category Management</h1>

            {message && <p className="success-message">{message}</p>}

            {/* ✅ Only ADMIN can add category */}
            {isAdmin && (
                <AddCategory onCategoryAdded={handleCategoryAdded} />
            )}

            <div className="table-card">
                <h2>Categories</h2>

                {loading && <p>Loading categories...</p>}

                {!loading && categories.length === 0 && (
                    <p>No categories found</p>
                )}

                {!loading && categories.length > 0 && (
                    <table className="category-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Category Name</th>
                                <th>Description</th>

                                {/* ✅ Actions only for ADMIN */}
                                {isAdmin && <th>Actions</th>}
                            </tr>
                        </thead>

                        <tbody>
                            {categories.map((cat) => (
                                <tr key={cat.id}>
                                    <td>{cat.id}</td>

                                    {editingId === cat.id && isAdmin ? (
                                        <>
                                            <td>
                                                <input
                                                    type="text"
                                                    value={editName}
                                                    onChange={(e) => setEditName(e.target.value)}
                                                    className="table-input"
                                                />
                                            </td>

                                            <td>
                                                <input
                                                    type="text"
                                                    value={editDescription}
                                                    onChange={(e) => setEditDescription(e.target.value)}
                                                    className="table-input"
                                                />
                                            </td>

                                            <td>
                                                <button
                                                    className="btn btn-success"
                                                    onClick={() => handleUpdate(cat.id)}
                                                >
                                                    Save
                                                </button>

                                                <button
                                                    className="btn btn-secondary"
                                                    onClick={handleCancel}
                                                >
                                                    Cancel
                                                </button>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td>{cat.name}</td>
                                            <td>{cat.description || "N/A"}</td>

                                            {isAdmin && (
                                                <td>
                                                    <button
                                                        className="btn btn-warning"
                                                        onClick={() => handleEdit(cat)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="btn btn-danger"
                                                        onClick={() => handleDelete(cat.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            )}
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default CategoryList;