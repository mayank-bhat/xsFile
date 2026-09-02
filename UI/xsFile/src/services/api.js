import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080"
    // headers: {
    //     "Content-Type": "application/json",
    // },
});


// ========================================
// Request Interceptor
// ========================================

api.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("xsfile_token");

        if (token) {

            config.headers.Authorization = `Bearer ${token}`;

        }

        return config;
    },

    (error) => {

        return Promise.reject(error);

    }
);


// ========================================
// Response Interceptor
// ========================================

api.interceptors.response.use(

    (response) => {

        return response;

    },

    (error) => {

        if (error.response?.status === 401) {

            console.warn(
                "Unauthorized request."
            );

            // Remove invalid/expired token
            localStorage.removeItem("xsfile_token");

        }

        return Promise.reject(error);

    }
);


export default api;