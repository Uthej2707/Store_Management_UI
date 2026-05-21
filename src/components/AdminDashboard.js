import React, {
    useEffect,
    useState
} from "react";

import {
    getCategories,
    getProducts
} from "../services/api";

import DashboardCard from "./DashboardCard";

import LoadingSpinner from "./LoadingSpinner";

function AdminDashboard() {

    const [loading, setLoading] =
        useState(false);

    const [categories, setCategories] =
        useState([]);

    const [products, setProducts] =
        useState([]);

    // ================= FETCH =================

    useEffect(() => {

        fetchDashboardData();

    }, []);

    const fetchDashboardData =
        async () => {

            try {

                setLoading(true);

                // CATEGORY API

                const categoryResponse =
                    await getCategories();

                // PRODUCT API

                const productResponse =
                    await getProducts(0, 100);

                setCategories(
                    categoryResponse.data || []
                );

                setProducts(
                    productResponse.data.data.content || []
                );

            } catch (error) {

                console.error(
                    "Dashboard error",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

    // ================= LOW STOCK =================

    const lowStockProducts =

        products.filter(
            (product) =>
                product.stock < 5
        );

    // ================= LOADING =================

    if (loading) {

        return <LoadingSpinner />;
    }

    return (

        <div className="admin-dashboard">

            <h1>
                Admin Analytics Dashboard
            </h1>

            {/* ================= CARDS ================= */}

            <div className="dashboard-grid">

                <DashboardCard
                    title="Total Products"
                    value={products.length}
                    type="primary"
                />

                <DashboardCard
                    title="Total Categories"
                    value={categories.length}
                    type="success"
                />

                <DashboardCard
                    title="Low Stock Products"
                    value={lowStockProducts.length}
                    type="danger"
                />

            </div>

            {/* ================= LOW STOCK TABLE ================= */}

            <div className="table-card">

                <h2>
                    Low Stock Alerts
                </h2>

                {lowStockProducts.length === 0 ? (

                    <p>
                        No low stock products
                    </p>

                ) : (

                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Stock</th>

                                <th>Category</th>

                            </tr>

                        </thead>

                        <tbody>

                            {lowStockProducts.map(
                                (product) => (

                                    <tr
                                        key={product.id}
                                    >

                                        <td>
                                            {product.id}
                                        </td>

                                        <td>
                                            {product.name}
                                        </td>

                                        <td>
                                            {product.stock}
                                        </td>

                                        <td>
                                            {product.categoryName}
                                        </td>

                                    </tr>
                                )
                            )}

                        </tbody>

                    </table>
                )}

            </div>

        </div>
    );
}

export default AdminDashboard;