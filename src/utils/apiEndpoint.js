
export const BASE_URL = "http://localhost:8080/api/v1.0";
const CLOUDINARY_CLOUD_NAME = ""

export const API_ENDPOINTS = {
    LOGIN: "/login",
    REGISTER: "/register",
    GET_USER_INFO: "/profile",
    GET_ALL_CATEGORIES: "/categories",
    ADD_CATEGORIES: "/categories",
    UPDATE_CATEGORY: (categoryId) => `/categories/${categoryId}`,
    ADD_INCOME: "/incomes",
    GET_INCOME: "/incomes",
    ADD_EXPANSE: "/expanses",
    GET_EXPANSE: "/expanses",
    GET_ALL_INCOME_THIS_MONTH: "/incomes/this-month",
    GET_ALL_EXPANSE_THIS_MONTH: "/expanses/this-month",
    DELETE_INCOME_ID: (incomeId) => `/incomes/${incomeId}`,
    DELETE_EXPANSE_ID: (expanseId) => `/expanses/${expanseId}`,
    CATEGORY_BY_TYPE: (type) => `/categories/${type}`,
    INCOME_EXCEL_DOWNLOAD: "/excel/download/income",
    EXPANSE_EXCEL_DOWNLOAD: "/excel/download/expanse",
    EMAIL_INCOME: "/email/income-excel",
    EMAIL_EXPANSE: "/email/expanse-excel",
    APPLY_FILTER: "/filter",
    DASHBOARD_DATA: "/dashboard",
    UPLOAD_IMAGE: `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`
}