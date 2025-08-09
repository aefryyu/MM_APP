import React from 'react';
import {ArrowRight} from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard.jsx";
import moment from "moment";

const RecentTransactions = ({transactions, onMore}) => {
    return (
        <div className="w-300 ">
            <div className="card w-full">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg">Recent Transaction</h3>

                    <button className="btn-primary" onChange={onMore}>
                        More <ArrowRight className="text-base" size={15}/>
                    </button>
                </div>

                <div className="mt-6">
                    {transactions?.slice(0, 5)?.map((item) => (
                        <TransactionInfoCard
                            key={item.id}
                            title={item.name}
                            icon={item.icon}
                            date={moment(item.date).format("Do MMM YYYY")}
                            amount={item.amount}
                            type={item.type}
                            hideDeleteBtn
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RecentTransactions;
