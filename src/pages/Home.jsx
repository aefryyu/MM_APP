import React, {useEffect, useState} from 'react';
import Dashboard from "../components/materials/Dashboard.jsx";
import {useUser} from "../hooks/useUser.jsx";
import InfoCard from "../components/materials/InfoCard.jsx";
import {Coins, Wallet, WalletCards} from "lucide-react";
import {addFormatRp} from "../utils/utils.js";
import {useNavigate} from "react-router-dom";
import axiosConfig from "../utils/axiosConfig.jsx";
import {API_ENDPOINTS} from "../utils/apiEndpoint.js";
import toast from "react-hot-toast";
import RecentTransactions from "../components/materials/RecentTransactions.jsx";

const Home = () => {
    useUser();
    const navigate = useNavigate();
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchDashboardData = async () => {
        if (loading) return
        setLoading(true);

        try {
            const response = await axiosConfig.get(API_ENDPOINTS.DASHBOARD_DATA)
            if(response.status === 200){
                setDashboardData(response.data)
            }
        } catch (error) {
            console.error("something went wrong", error)
            toast.error(error.message || "Something went wrong")
        }finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchDashboardData()
        return () => {}
    }, []);
    return (
        <Dashboard activeMenu="Dashboard">
            <div className="my-5 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/*DISPLAY DASHBOARD CARD*/}
                    <InfoCard
                        icon={<WalletCards/>}
                        label="total balances"
                        value={addFormatRp(dashboardData?.totalBalance || 0)}
                        color="bg-purple-800"
                    />
                    <InfoCard
                        icon={<Wallet />}
                        label="total incomes"
                        value={addFormatRp(dashboardData?.totalIncome || 0)}
                        color="bg-green-800"
                    />
                    <InfoCard
                        icon={<Coins/>}
                        label="total expanses"
                        value={addFormatRp(dashboardData?.totalExpanse || 0)}
                        color="bg-red-800"
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 w-full">
                    <RecentTransactions
                        transactions={dashboardData?.recentTransaction}
                        onMore={() => navigate("/expanse")}
                    />
                </div>
            </div>
        </Dashboard>
    );
};

export default Home;
