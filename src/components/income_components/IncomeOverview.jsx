import React, {useEffect, useState} from "react";
import {prepareIncomeLineChartData} from "../../utils/utils.js";
import {Plus} from "lucide-react";
import CustomLineChart from "../materials/CustomLineChart.jsx";


const IncomeOverview = ({transactions, onAddIncome}) => {
    const [chartData, setChartData] = useState([])

    useEffect(() => {
        const result = prepareIncomeLineChartData(transactions)
        setChartData(result)
        console.log(result)
    }, [transactions]);


    return (
        <div className="card">
            <div className="flex items-center justify-between">
                <div>
                    <h5 className="text-lg">
                        Income Overview
                    </h5>
                    <p className="text-xs text-gray-400 mt-0 5">
                        Track your earnings over time and analyze your income trends
                    </p>
                </div>
                <button
                    onClick={onAddIncome}
                    className="add-btn"
                >
                    <Plus className="text-lg" size={15}/>Add Income
                </button>

            </div>
            <div className="mt-10">
                <CustomLineChart data={chartData}/>
            </div>
        </div>
    );
};

export default IncomeOverview;
