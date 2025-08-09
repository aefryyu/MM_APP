import React, {useEffect, useState} from 'react';
import Dashboard from "../components/materials/Dashboard.jsx";
import {useUser} from "../hooks/useUser.jsx";
import {Plus} from "lucide-react";
import CategoryList from "../components/category_components/CategoryList.jsx";
import axiosConfig from "../utils/axiosConfig.jsx";
import {API_ENDPOINTS} from "../utils/apiEndpoint.js";
import toast from "react-hot-toast";
import Modal from "../components/materials/Modal.jsx";
import AddCategoryForm from "../components/category_components/AddCategoryForm.jsx";

const Category = () => {
    useUser();
    const [loading, setLoading] = useState(false)
    const [categoryData, setCategoryData] = useState([])
    const [openAddCategoryModal, setOpenAddCategoryModal] = useState(false)
    const [openEditCategoryModal, setOpenEditCategoryModal] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState(null)

    const fetchCategoryDetails = async () => {
        if (loading) return;
        setLoading(true)

        try {
            const response = await axiosConfig.get(API_ENDPOINTS.GET_ALL_CATEGORIES);
            if (response.status === 200) {
                console.log('categories', response.data)
                setCategoryData(response.data)
            }
        } catch (error) {
            console.error("something went wrong", error)
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCategoryDetails()
    }, []);

    const handleAddCategory = async (category) => {
        const {name, type, icon} = category

        if (!name.trim()) {
            toast.error("name is required")
            return
        }

        const isDuplicate = categoryData.some((category) => {
            return category.name.toLowerCase() === name.trim().toLowerCase()
        })

        if (isDuplicate) {
            toast.error("Category name already exist")
            return
        }

        try {
            const response = await axiosConfig.post(API_ENDPOINTS.ADD_CATEGORIES, {
                name, type, icon
            })
            if (response.status === 201) {
                toast.success("category added successfully")
                setOpenAddCategoryModal(false)
                fetchCategoryDetails()
            }
        } catch (error) {
            console.error("error add category", error)
            toast.error(error.response?.data?.message || "Failed added category")
        }
    }

    const handleEditCategory = (categoryToEdit) => {
        setSelectedCategory(categoryToEdit)
        setOpenEditCategoryModal(true)
    }

    const handleUpdateCategory = async (updatedCategory) => {
        const {id, name, type, icon} = updatedCategory
        if (!name.trim()) {
            toast.error("Category name is required")
            return
        }
        if (!id) {
            toast.error("something went wrong")
            return
        }

        try{
            await axiosConfig.put(API_ENDPOINTS.UPDATE_CATEGORY(id), {name, type, icon})
            setOpenEditCategoryModal(false)
            setSelectedCategory(null)
            toast.success("Category updated successfully")
            fetchCategoryDetails()
        }catch (error){
            console.error("Error updating", error.response?.data?.message || error.message)
            toast.error("Error updating", error.response?.data?.message || error.message)

        }
    }

    return (
        <Dashboard activeMenu="Category">
            <div className="my-5 mx-auto">
                {/*Add button to add category*/}
                <div className="flex justify-between items-center mb-5">
                    <h2 className="text-2xl font-semibold">All Categories</h2>
                    <button
                        onClick={() => setOpenAddCategoryModal(true)}
                        className="flex items-center gap-2 bg-green-50 text-green-700 border border-green-100 rounded-md px-3 py-1.5 text-sm font-medium hover:bg-green-100 transition-colors duration-200 cursor-pointer"
                    >
                        <Plus size={16} className="text-green-700"/>
                        Add Category
                    </button>

                </div>

                {/*Category List*/}
                <CategoryList categories={categoryData} onEditCategory={handleEditCategory}/>

                {/*Adding category  modal*/}
                <Modal
                    isOpen={openAddCategoryModal}
                    onClose={() => setOpenAddCategoryModal(false)}
                    title="Add Category"
                >
                    <AddCategoryForm onAddCategory={handleAddCategory}/>
                </Modal>

                {/*Updating category  modal*/}
                <Modal
                    isOpen={openEditCategoryModal}
                    onClose={() => {
                        setOpenEditCategoryModal(false)
                        setSelectedCategory(null)
                    }}
                    title="Edit Category"
                >
                    <AddCategoryForm
                        initialCategoryData={selectedCategory}
                        onEditCategory={handleUpdateCategory}
                        isEditing={true}
                    />
                </Modal>
            </div>
        </Dashboard>
    );
};

export default Category;
