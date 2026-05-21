import React from "react";

import ProductList from "../components/ProductList";

function ProductsPage({ refreshProducts }) {

    return (

        <div>

            <h2>Products</h2>

            <ProductList
                refreshProducts={refreshProducts}
            />

        </div>
    );
}

export default ProductsPage;