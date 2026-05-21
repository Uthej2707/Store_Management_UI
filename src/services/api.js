import axios from "axios";

import { toast } from "react-toastify";

// ================= BASE URL =================

const BASE_URL =
    "http://localhost:8080/api/v1";

// ================= AXIOS INSTANCE =================

const api = axios.create({

    baseURL: BASE_URL,

    headers: {

        "Content-Type":
            "application/json"
    }
});

// =================================================
// REQUEST INTERCEPTOR
// =================================================

api.interceptors.request.use(

    (config) => {

        const token =
            localStorage.getItem(
                "token"
            );

        // AUTO JWT TOKEN

        if (token) {

            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },

    (error) => {

        return Promise.reject(error);
    }
);

// =================================================
// RESPONSE INTERCEPTOR
// =================================================

api.interceptors.response.use(

    // SUCCESS

    (response) => response,

    // ERROR

    (error) => {

        console.error(
            "API ERROR:",
            error
        );

        // ================= 401 =================

        if (
            error.response &&
            error.response.status === 401
        ) {

            toast.error(
                "Session expired. Please login again."
            );

            // CLEAR STORAGE

            localStorage.removeItem(
                "token"
            );

            localStorage.removeItem(
                "role"
            );

            localStorage.removeItem(
                "username"
            );

            localStorage.removeItem(
                "cartItems"
            );

            // REDIRECT LOGIN

            window.location.href = "/";
        }

        // ================= 403 =================

        else if (
            error.response &&
            error.response.status === 403
        ) {

            toast.error(
                "Access denied"
            );
        }

        // ================= 500 =================

        else if (
            error.response &&
            error.response.status >= 500
        ) {

            toast.error(
                "Server error occurred"
            );
        }

        // ================= NETWORK =================

        else if (
            error.code === "ERR_NETWORK"
        ) {

            toast.error(
                "Network error. Backend may be down."
            );
        }

        return Promise.reject(error);
    }
);

// =================================================
// AUTH APIs
// =================================================

export const loginUser = (loginData) => {

    return api.post(
        "/auth/login",
        loginData
    );
};

// =================================================
// REGISTER APIs
// =================================================

export const registerUser = (userData) => {

    return api.post(
        "/users/register",
        userData
    );
};

// =================================================
// CATEGORY APIs
// =================================================

export const getCategories = () => {

    return api.get("/categories");
};

export const createCategory = (
    category
) => {

    return api.post(
        "/categories",
        category
    );
};

export const updateCategory = (
    id,
    category
) => {

    return api.put(
        `/categories/${id}`,
        category
    );
};

export const deleteCategory = (id) => {

    return api.delete(
        `/categories/${id}`
    );
};

// =================================================
// PRODUCT APIs
// =================================================

export const getProducts = (
    page = 0,
    size = 5
) => {

    return api.get(
        `/products?page=${page}&size=${size}`
    );
};

export const createProduct = (
    product
) => {

    return api.post(
        "/products",
        product
    );
};

export const updateProduct = (
    id,
    product
) => {

    return api.put(
        `/products/${id}`,
        product
    );
};

export const deleteProduct = (id) => {

    return api.delete(
        `/products/${id}`
    );
};

// =================================================
// ORDER APIs
// =================================================

export const createOrder = (
    orderData
) => {

    return api.post(
        "/orders",
        orderData
    );
};

export const getOrdersByUsername = (
    username
) => {

    return api.get(
        `/orders/user/${username}`
    );
};

export const cancelOrder = (
    orderId
) => {

    return api.put(
        `/orders/cancel/${orderId}`
    );
};

// =================================================
// EXPORT
// =================================================

export default api;