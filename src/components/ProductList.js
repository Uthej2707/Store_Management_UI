import React, {
    useEffect,
    useState
} from "react";

import {
    deleteProduct,
    getProducts,
    updateProduct
} from "../services/api";

import { useCart } from "../context/CartContext";

import { toast } from "react-toastify";

import LoadingSpinner from "./LoadingSpinner";

function ProductList({
    refreshProducts
}) {

    // ================= STATE =================

    const [products, setProducts] =
        useState([]);

    const [page, setPage] =
        useState(0);

    const [totalPages, setTotalPages] =
        useState(0);

    const [loading, setLoading] =
        useState(false);

    const { addToCart } = useCart();

    const [searchText, setSearchText] =
        useState("");

    const [categoryFilter,
        setCategoryFilter] =
        useState("");

    const [editingProductId,
        setEditingProductId] =
        useState(null);

    const [editProduct,
        setEditProduct] =
        useState({

            name: "",
            price: "",
            stock: "",
            categoryName: ""
        });

    // ================= ROLE =================

    const role =
        localStorage.getItem("role");

    const isAdmin =
        role === "ROLE_ADMIN";

    const isUser =
        role === "ROLE_USER";

    // ================= EFFECTS =================

    useEffect(() => {

        fetchProducts();

    }, [page, refreshProducts]);

    useEffect(() => {

        setPage(0);

    }, [searchText, categoryFilter]);

    // ================= FETCH =================

    const fetchProducts = async () => {

        try {

            setLoading(true);

            const response =
                await getProducts(page, 5);

            console.log(
                "PRODUCT DATA:",
                response.data
            );

            const pageData =
                response.data.data;

            setProducts(
                pageData.content || []
            );

            setTotalPages(
                pageData.totalPages || 0
            );

        } catch (error) {

            console.error(
                "Error fetching products",
                error
            );

            toast.error(
                "Failed to load products"
            );

            setProducts([]);

        } finally {

            setLoading(false);
        }
    };

    // ================= FILTER =================

    const filteredProducts =
        products.filter((product) => {

            const matchesSearch =

                product.name
                    .toLowerCase()
                    .includes(
                        searchText.toLowerCase()
                    );

            const matchesCategory =

                categoryFilter === "" ||

                product.categoryName ===
                categoryFilter;

            return (
                matchesSearch &&
                matchesCategory
            );
        });

    const categories = [

        ...new Set(
            products.map(
                (p) => p.categoryName
            )
        )
    ];

    // ================= DELETE =================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Delete this product?"
            );

        if (!confirmDelete) return;

        try {

            await deleteProduct(id);

            toast.success(
                "Product deleted successfully"
            );

            fetchProducts();

        } catch (error) {

            console.error(
                "Error deleting product",
                error
            );

            toast.error(
                "Failed to delete product"
            );
        }
    };

    // ================= EDIT =================

    const handleEditClick = (product) => {

        setEditingProductId(product.id);

        setEditProduct({

            name: product.name,

            price: product.price,

            stock: product.stock,

            categoryName:
                product.categoryName
        });
    };

    const handleEditChange = (e) => {

        setEditProduct({

            ...editProduct,

            [e.target.name]:
                e.target.value
        });
    };

    // ================= UPDATE =================

    const handleUpdate = async (id) => {

        try {

            await updateProduct(id, {

                name:
                    editProduct.name,

                price:
                    Number(editProduct.price),

                stock:
                    Number(editProduct.stock),

                categoryName:
                    editProduct.categoryName
            });

            toast.success(
                "Product updated successfully"
            );

            setEditingProductId(null);

            fetchProducts();

        } catch (error) {

            console.error(
                "Error updating product",
                error
            );

            toast.error(
                "Failed to update product"
            );
        }
    };

    const handleCancel = () => {

        setEditingProductId(null);
    };

    // ================= LOADING =================

    if (loading) {

        return <LoadingSpinner />;
    }

    // ================= EMPTY =================

    if (products.length === 0) {

        return (

            <div className="empty-cart">

                <h2>
                    No products found
                </h2>

            </div>
        );
    }

    // ================= UI =================

    return (

        <div>

            <h2>
                Products
            </h2>

            {/* ================= FILTERS ================= */}

            <div className="search-filter">

                <input
                    type="text"
                    placeholder="Search product..."
                    value={searchText}
                    onChange={(e) =>
                        setSearchText(
                            e.target.value
                        )
                    }
                />

                <select
                    value={categoryFilter}
                    onChange={(e) =>
                        setCategoryFilter(
                            e.target.value
                        )
                    }
                    style={{
                        marginLeft: "10px"
                    }}
                >

                    <option value="">
                        All Categories
                    </option>

                    {categories.map(
                        (category) => (

                            <option
                                key={category}
                                value={category}
                            >
                                {category}
                            </option>
                        )
                    )}

                </select>

            </div>

            {/* ================= TABLE ================= */}

            <table>

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Name</th>

                        <th>Price</th>

                        <th>Stock</th>

                        <th>Category</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {filteredProducts.map(
                        (product) => (

                            <tr key={product.id}>

                                <td>
                                    {product.id}
                                </td>

                                {/* NAME */}

                                <td>

                                    {editingProductId ===
                                        product.id ? (

                                        <input
                                            type="text"
                                            name="name"
                                            value={
                                                editProduct.name
                                            }
                                            onChange={
                                                handleEditChange
                                            }
                                        />

                                    ) : (
                                        product.name
                                    )}

                                </td>

                                {/* PRICE */}

                                <td>

                                    {editingProductId ===
                                        product.id ? (

                                        <input
                                            type="number"
                                            name="price"
                                            value={
                                                editProduct.price
                                            }
                                            onChange={
                                                handleEditChange
                                            }
                                        />

                                    ) : (
                                        product.price
                                    )}

                                </td>

                                {/* STOCK */}

                                <td>

                                    {editingProductId ===
                                        product.id ? (

                                        <input
                                            type="number"
                                            name="stock"
                                            value={
                                                editProduct.stock
                                            }
                                            onChange={
                                                handleEditChange
                                            }
                                        />

                                    ) : (
                                        product.stock
                                    )}

                                </td>

                                {/* CATEGORY */}

                                <td>

                                    {editingProductId ===
                                        product.id ? (

                                        <input
                                            type="text"
                                            name="categoryName"
                                            value={
                                                editProduct.categoryName
                                            }
                                            onChange={
                                                handleEditChange
                                            }
                                        />

                                    ) : (
                                        product.categoryName
                                    )}

                                </td>

                                {/* ACTIONS */}

                                <td>

                                    {isAdmin && (

                                        editingProductId ===
                                            product.id ? (

                                            <>

                                                <button
                                                    onClick={() =>
                                                        handleUpdate(
                                                            product.id
                                                        )
                                                    }
                                                >
                                                    Update
                                                </button>

                                                <button
                                                    className="btn-secondary"
                                                    onClick={
                                                        handleCancel
                                                    }
                                                >
                                                    Cancel
                                                </button>

                                            </>

                                        ) : (

                                            <>

                                                <button
                                                    onClick={() =>
                                                        handleEditClick(
                                                            product
                                                        )
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="btn-danger"
                                                    onClick={() =>
                                                        handleDelete(
                                                            product.id
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </button>

                                            </>
                                        )
                                    )}

                                    {isUser && (

                                        <button
                                            className="btn-success"
                                            onClick={() =>
                                                addToCart(
                                                    product
                                                )
                                            }
                                        >
                                            Add To Cart
                                        </button>
                                    )}

                                </td>

                            </tr>
                        )
                    )}

                </tbody>

            </table>

            {/* ================= PAGINATION ================= */}

            <div
                style={{
                    marginTop: "15px"
                }}
            >

                <button
                    disabled={page === 0}
                    onClick={() =>
                        setPage(page - 1)
                    }
                >
                    Previous
                </button>

                <span
                    style={{
                        margin: "0 10px"
                    }}
                >
                    Page {page + 1}
                    {" "}of{" "}
                    {totalPages}
                </span>

                <button
                    disabled={
                        page + 1 >= totalPages
                    }
                    onClick={() =>
                        setPage(page + 1)
                    }
                >
                    Next
                </button>

            </div>

        </div>
    );
}

export default ProductList;