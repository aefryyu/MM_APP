import axios from "axios";
import {BASE_URL} from "./apiEndpoint.js";


const axiosConfig = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    }
})

const excludeEndpoints = ["/login", "/register", "/status", "/health", "/activate"];

axiosConfig.interceptors.request.use((config) => {
    const shouldSkipToken = excludeEndpoints.some((endpoint)=>{
        return config.url?.includes(endpoint)
    })

    if (!shouldSkipToken) {
        const accessToken = localStorage.getItem("token");
        if(accessToken){
            config.headers.Authorization = `Bearer ${accessToken}`
        }
    }
    return config;
}, (error) => {
    return Promise.reject(error);
})

axiosConfig.interceptors.response.use((response) => {
    return response;
}, (error) => {
    if(error.response.status === 401) {
        window.location.href = "/login";
    }else if(error.response.status === 500){
        console.error("Server error. Please try again later");
    }else if(error.response.code === "ECONNABORTED"){
        console.error("Request time out. Please try again later");
    }
    return Promise.reject(error);
})

export default axiosConfig;