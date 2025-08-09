import React, {useState} from 'react';
import Dashboard from "../components/materials/Dashboard.jsx";
import {useUser} from "../hooks/useUser.jsx";
import {Search} from "lucide-react";
import axiosConfig from "../utils/axiosConfig.jsx";
import {API_ENDPOINTS} from "../utils/apiEndpoint.js";
import toast from "react-hot-toast";
import TransactionInfoCard from "../components/materials/TransactionInfoCard.jsx";
import moment from "moment";

const Filter = () => {
    useUser();
    const [type, setType] = useState("income")
    const [startDate, setStartDate] = useState("")
    const [endDate, setEndDate] = useState("")
    const [keyword, setKeyword] = useState("")
    const [sortField, setSortField] = useState("date")
    const [sortOrder, setSortOrder] = useState("asc")
    const [transaction, setTransaction] = useState([])
    const [loading, setLoading] = useState(false)

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true)
        try {
            const response = await axiosConfig.post(API_ENDPOINTS.APPLY_FILTER, {
                type, startDate, endDate, keyword, sortField, sortOrder,
            })
            console.log(response?.data)
            setTransaction(response.data)
        } catch (error) {
            console.err("Error: ", error)
            toast.error(error.message || "Something went wrong");
        }finally {
            setLoading(false)
        }
    }

    return (
        <Dashboard activeMenu="Filters">
            <div className="my-5 mx-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold">Filter Transaction</h2>
                </div>
                <div className="card p-4 mb-4">
                    <div className="flex items-center justify-between mb-4">
                        <h5 className="text-lg font-semibold">Select the filters</h5>
                    </div>
                    <form className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-4">
                        <div className="">
                            <label className="block text-sm font-medium mb-1" htmlFor="type">Type</label>
                            <select
                                value={type}
                                id="type"
                                className="w-full border rounded px-3 py-2"
                                onChange={e => setType(e.target.value)}
                            >
                                <option value="income">Income</option>
                                <option value="expanse">Expanse</option>
                            </select>
                        </div>
                        <div className="">
                            <label htmlFor="startdate" className="block text-sm font-medium mb-1">Start Date</label>
                            <input
                                value={startDate}
                                id="startdate"
                                type="date"
                                className="w-full border rounded px-3 py-2"
                                onChange={e => setStartDate(e.target.value)}
                            />
                        </div>
                        <div className="">
                            <label htmlFor="enddate" className="block text-sm font-medium mb-1">End Date</label>
                            <input
                                value={endDate}
                                id="enddate"
                                type="date"
                                className="w-full border rounded px-3 py-2"
                                onChange={e => setEndDate(e.target.value)}
                            />
                        </div>
                        <div className="">
                            <label htmlFor="sortfield" className="block text-sm font-medium mb-1">Sort Field</label>
                            <select
                                value={sortField}
                                id="sortfield"
                                className="w-full border rounded px-3 py-2"
                                onChange={e => setSortField(e.target.value)}
                            >
                                <option value="date">Date</option>
                                <option value="amount">Amount</option>
                                <option value="category">Category</option>
                            </select>
                        </div>
                        <div className="">
                            <label className="block text-sm font-medium mb-1" htmlFor="sortorder">Sort Order</label>
                            <select
                                value={sortOrder}
                                id="sortorder"
                                className="w-full border rounded px-3 py-2"
                                onChange={e => setSortOrder(e.target.value)}
                            >
                                <option value="asc">Ascending</option>
                                <option value="desc">Descending</option>
                            </select>
                        </div>
                        <div className="sm:col-span-1 md:col-span-1 flex items-end">
                            <div className="w-full">
                                <label className="block text-sm font-medium mb-1" htmlFor="keyword">Search</label>
                                <input
                                    value={keyword}
                                    id="keyword"
                                    type="text"
                                    className="w-full border rounded px-3 py-2"
                                    placeholder="Search..."
                                    onChange={e => setKeyword(e.target.value)}
                                />
                            </div>
                            <button onClick={handleSearch}
                                    className="ml-2 mb-1 p-2 bg-purple-800 hover:bg-purple-900 text-white rounded flex items-center justify-center cursor-pointer">
                                <Search size={20}/>
                            </button>
                        </div>
                    </form>
                </div>
                <div className="card p-4">
                    <div className="flex justify-between items-center mb-4">
                        <h5 className="text-2xl font-semibold">Transaction</h5>
                    </div>
                    {transaction.length === 0 && !loading ? (
                        <p className="text-gray-500">Select the filter and apply to filter the transaction</p>
                    ) : ""}
                    {loading ? (
                        <p className="text-gray-500">loading transaction</p>
                    ) : ""}

                    {transaction.map((tx) => (
                        <TransactionInfoCard
                            key={tx.id}
                            title={tx.name}
                            icon={tx.icon}
                            date={moment(tx.date).format("Do MMM YYYY")}
                            amount={tx.amount}
                            type={tx.type}
                            hideDeleteBtn
                        />
                    ))
                    }
                </div>
            </div>
        </Dashboard>
    );
};

export default Filter;
