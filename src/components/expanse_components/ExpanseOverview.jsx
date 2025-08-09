import React, {useEffect, useState} from "react";
import {prepareExpanseLineChartData} from "../../utils/utils.js";
import {Plus} from "lucide-react";
import CustomLineChart from "../materials/CustomLineChart.jsx";


const ExpanseOverview = ({transactions, onAddExpanse}) => {
    const [chartData, setChartData] = useState([])

    useEffect(() => {
        const result = prepareExpanseLineChartData(transactions)
        setChartData(result)
        console.log(result)
    }, [transactions]);
    return (
        <div className="card">
            <div className="flex items-center justify-between">
                <div>
                    <h5 className="text-lg">
                        Expanse Overview
                    </h5>
                    <p className="text-xs text-gray-400 mt-0 5">
                        Track your earnings over time and analyze your expanse trends
                    </p>
                </div>
                <button
                    onClick={onAddExpanse}
                    className="add-btn"
                >
                    <Plus className="text-lg" size={15}/>Add Expanse
                </button>

            </div>
            <div className="mt-10">
                <CustomLineChart data={chartData}/>
            </div>
        </div>
    );
};

export default ExpanseOverview;
