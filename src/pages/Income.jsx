import React, {useEffect, useState} from 'react';
import Dashboard from "../components/materials/Dashboard.jsx";
import {useUser} from "../hooks/useUser.jsx";
import axiosConfig from "../utils/axiosConfig.jsx";
import {API_ENDPOINTS} from "../utils/apiEndpoint.js";
import toast from "react-hot-toast";
import IncomeList from "../components/income_components/IncomeList.jsx";
import Modal from "../components/materials/Modal.jsx";
import AddIncomeForm from "../components/income_components/AddIncomeForm.jsx";
import DeleteAlert from "../components/materials/DeleteAlert.jsx";
import IncomeOverview from "../components/income_components/IncomeOverview.jsx";

const Income = () => {
    useUser()
    const [incomeData, setIncomeData] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(false)
    const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false)
    const [openDeleteAlert, setOpenDeleteAlert] = useState({
        show: false, data: null
    })

    const fetchIncomeDetails = async () => {
        if (loading) return
        setLoading(true)

        try {
            const response = await axiosConfig.get(API_ENDPOINTS.GET_ALL_INCOME_THIS_MONTH)
            if (response.status === 200) {
                // console.log("income list : ", response?.data)
                setIncomeData(response.data)
            }
        } catch (error) {
            console.error("something went wrong", error)
            toast.error(error.response?.data?.message || "Failed fetch income")
        } finally {
            setLoading(false)
        }
    }

    //fetch categories for income
    const fetchIncomeCategories = async () => {
        try{
            const response = await axiosConfig.get(API_ENDPOINTS.CATEGORY_BY_TYPE("income"))
            if(response.status === 200) {
                console.log('income categories : ',response?.data)
                setCategories(response.data)
            }
        }catch (error) {
            console.log("Error : ", error)
            toast.error(error.data?.message || "something went wrong")
        }
    }

    //save income to db
    const handleAddIncome = async (income) => {
        const {name, amount, date, icon, categoryId} = income

        if(!name.trim()){
            toast.error("please add name first")
            return
        }

        if(!amount || isNaN(amount) || Number(amount) <= 0){
            toast.error("please enter an amount with valid number")
            return
        }

        if(!date){
            toast.error("please add date with valid date")
        }

        const today = new Date().toISOString().split("T")[0];
        if(date !== today){
            toast.error("date cannot be in the past");
            return
        }

        if(!categoryId) {
            toast.error("select category")
            return
        }

        try{
            const response = await axiosConfig.post(API_ENDPOINTS.ADD_INCOME, {
                name, amount: Number(amount), date, icon, categoryId
            })
            if(response.status === 201){
                setOpenAddIncomeModal(false)
                toast.success("add income success")
                fetchIncomeDetails()
                fetchIncomeCategories()
            }
        }catch (error){
            console.log("error: ", error)
            toast.error(error.response?.data?.message || "Internal server error")
        } finally {
            setLoading(false)
        }
    }

    //delete income
    const deleteIncome = async (id) => {
        try{
            await axiosConfig.delete(API_ENDPOINTS.DELETE_INCOME_ID(id))
            setOpenDeleteAlert({show: false, data: null})
            toast.success("Income delete successfully")
            fetchIncomeDetails()
        }catch (error){
            console.log("error: ", error)
            toast.error(error.response?.data?.message || "Something went wrong..")
        }
    }

    const handleDownloadIncomeDetails = async () => {
        try{
            const response = await axiosConfig.get(API_ENDPOINTS.INCOME_EXCEL_DOWNLOAD,
                {
                    responseType: "blob"
                })
            const disposition = response.headers["content-disposition"];
            let filename = "income.xlsx";
            if (disposition && disposition.includes("filename=")) {
                filename = disposition.split("filename=")[1].replace(/"/g, "");
            }

            const url = window.URL.createObjectURL(new Blob([response.data]))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", filename)
            document.body.appendChild(link)
            link.click()
            link.parentNode.removeChild(link)
            window.URL.revokeObjectURL(url)
            toast.success("download successfully")
        }catch (error){
            console.error("Error: ", error)
            toast.error(error.response?.data?.message || "Something went wrong")
        }
    }

    const handleEmailIncomeDetails = async () => {
        try{
            const response = await axiosConfig.get(API_ENDPOINTS.EMAIL_INCOME)
            if(response.status === 200){
                toast.success("sending email income detail")
            }
        }catch (error){
            console.error("Error: ", error)
            toast.error(error.response?.data?.message || "Something went wrong")
        }
    }

    useEffect(() => {
        fetchIncomeDetails()
        fetchIncomeCategories()
    },[])

    return (
        <Dashboard activeMenu="Income">
            <div className="my-5 mx-auto">
                <div className="grid grid-cols-1 gap-6">
                    {/*overview income with line char*/}
                    <IncomeOverview
                        transactions={incomeData}
                        onAddIncome={() => setOpenAddIncomeModal(true)}
                    />
                </div>

                <IncomeList
                    transactions={incomeData}
                    onDelete={(id) => setOpenDeleteAlert({show: true, data: id})}
                    onDownload={handleDownloadIncomeDetails}
                    onEmail={handleEmailIncomeDetails}
                />

                {/*Add Income Modal*/}
                <Modal
                    isOpen={openAddIncomeModal}
                    onClose={() => setOpenAddIncomeModal(false)}
                    title="Add Income"
                >
                    <AddIncomeForm
                        onAddIncome={(income) => handleAddIncome(income)}
                        categories={categories}
                    />
                </Modal>

                {/*Delete Income Modal*/}
                <Modal
                    isOpen={openDeleteAlert.show}
                    onClose={() => setOpenDeleteAlert({show: false, data: null})}
                    title="Delete Income"
                >
                    <DeleteAlert
                        content="Are you sure to delete this income ?"
                        onDelete={() => deleteIncome(openDeleteAlert.data)}
                    />
                </Modal>
            </div>
        </Dashboard>
    );
};

export default Income;
