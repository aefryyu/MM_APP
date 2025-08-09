import React, {useEffect, useState} from 'react';
import Dashboard from "../components/materials/Dashboard.jsx";
import {useUser} from "../hooks/useUser.jsx";
import Modal from "../components/materials/Modal.jsx";
import AddExpanseForm from "../components/expanse_components/AddExpanseForm.jsx";
import axiosConfig from "../utils/axiosConfig.jsx";
import {API_ENDPOINTS} from "../utils/apiEndpoint.js";
import toast from "react-hot-toast";
import DeleteAlert from "../components/materials/DeleteAlert.jsx";
import ExpanseOverview from "../components/expanse_components/ExpanseOverview.jsx";
import ExpanseList from "../components/expanse_components/ExpanseList.jsx";

const Expanse = () => {
    useUser();
    const [expanseData, setExpanseData] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(false)
    const [openAddExpanseModal, setOpenAddExpanseModal] = useState(false)
    const [openDeleteAlert, setOpenDeleteAlert] = useState({
        show: false, data: null
    })

    const fetchExpanseDetails = async () => {
        if (loading) return
        setLoading(true)

        try {
            const response = await axiosConfig.get(API_ENDPOINTS.GET_ALL_EXPANSE_THIS_MONTH)
            if (response.status === 200) {
                // console.log("expanse list : ", response?.data)
                setExpanseData(response.data)
            }
        } catch (error) {
            console.error("something went wrong", error)
            toast.error(error.response?.data?.message || "Failed fetch expanse")
        } finally {
            setLoading(false)
        }
    }

    //fetch categories for expanse
    const fetchExpanseCategories = async () => {
        try{
            const response = await axiosConfig.get(API_ENDPOINTS.CATEGORY_BY_TYPE("expanse"))
            if(response.status === 200) {
                console.log('expanse categories : ',response?.data)
                setCategories(response.data)
            }
        }catch (error) {
            console.log("Error : ", error)
            toast.error(error.data?.message || "something went wrong")
        }
    }

    const handleAddExpanse = async (expanse) => {
        const {name, amount, date, icon, categoryId} = expanse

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
            const response = await axiosConfig.post(API_ENDPOINTS.ADD_EXPANSE, {
                name, amount: Number(amount), date, icon, categoryId
            })
            if(response.status === 201){
                setOpenAddExpanseModal(false)
                toast.success("add expanse success")
                fetchExpanseDetails()
                fetchExpanseCategories()
            }
        }catch (error){
            console.log("error: ", error)
            toast.error(error.response?.data?.message || "Internal server error")
        } finally {
            setLoading(false)
        }
    }

    const handleDownloadExpanseDetails = async () => {
        try{
            const response = await axiosConfig.get(API_ENDPOINTS.EXPANSE_EXCEL_DOWNLOAD,
                {
                    responseType: "blob"
                })
            const disposition = response.headers["content-disposition"];
            let filename = "expanse.xlsx";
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

    const handleEmailExpanseDetails = async () => {
        try{
            const response = await axiosConfig.get(API_ENDPOINTS.EMAIL_EXPANSE)
            if(response.status === 200){
                toast.success("sending email expanse detail")
            }
        }catch (error){
            console.error("Error: ", error)
            toast.error(error.response?.data?.message || "Something went wrong")
        }
    }
    //delete expanse
    const deleteExpanse = async (id) => {
        try{
            await axiosConfig.delete(API_ENDPOINTS.DELETE_EXPANSE_ID(id))
            setOpenDeleteAlert({show: false, data: null})
            toast.success("Expanse delete successfully")
            fetchExpanseDetails()
        }catch (error){
            console.log("error: ", error)
            toast.error(error.response?.data?.message || "Something went wrong..")
        }
    }

    useEffect(() => {
        fetchExpanseDetails()
        fetchExpanseCategories()
    },[])

    return (
        <Dashboard activeMenu="Expanse">

            <div className="my-5 mx-auto">
                <div className="grid grid-cols-1 gap-6">
                    {/*overview expanse with line char*/}
                    <ExpanseOverview
                        transactions={expanseData}
                        onAddExpanse={() => setOpenAddExpanseModal(true)}
                    />
                </div>

                <ExpanseList
                    transactions={expanseData}
                    onDelete={(id) => setOpenDeleteAlert({show: true, data: id})}
                    onDownload={handleDownloadExpanseDetails}
                    onEmail={handleEmailExpanseDetails}
                />

                {/*Add Expanse Modal*/}
                <Modal
                    isOpen={openAddExpanseModal}
                    onClose={() => setOpenAddExpanseModal(false)}
                    title="Add Expanse"
                >
                    <AddExpanseForm
                        onAddExpanse={(expanse) => handleAddExpanse(expanse)}
                        categories={categories}
                    />
                </Modal>

                {/*Delete Expanse Modal*/}
                <Modal
                    isOpen={openDeleteAlert.show}
                    onClose={() => setOpenDeleteAlert({show: false, data: null})}
                    title="Delete Expanse"
                >
                    <DeleteAlert
                        content="Are you sure to delete this expanse ?"
                        onDelete={() => deleteExpanse(openDeleteAlert.data)}
                    />
                </Modal>
            </div>
        </Dashboard>
    );
};

export default Expanse;
