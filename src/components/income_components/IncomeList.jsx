import {Download, LoaderCircle, Mail} from "lucide-react";
import TransactionInfoCard from "../materials/TransactionInfoCard.jsx";
import moment from "moment";
import {useState} from "react";

const IncomeList = ({transactions, onDelete, onDownload, onEmail}) => {
    const [loading, setLoading] = useState(false);

    const handleEmail = async () => {
        setLoading(true);
        try {
            await onEmail();
        } finally {
            setLoading(false);
        }
    }

    const handleDownload = async () => {
        setLoading(true);
        try {
            await onDownload();
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="card mt-4">
            <div className="flex items-center justify-between ">
                <h5 className="text-lg">Income Sources</h5>
                <div className="flex items-center justify-end gap-2">
                    <button
                        disabled={loading}
                        onClick={handleEmail}
                        className="flex items-center gap-2 px-3 py-1 border-none bg-gray-100 rounded-md shadow-sm text-gray-700 hover:text-purple-500 hover:border-purple-400 transition cursor-pointer">

                        {loading ? (
                            <>
                                <LoaderCircle className="w-5 h-5 animate-spin"/>
                                Emailing..
                            </>
                        ) : (
                            <>
                                <Mail size={15} className="text-base"/>
                                Email
                            </>
                        )}
                    </button>
                    <button
                        disabled={loading}
                        onClick={handleDownload}
                        className="flex items-center gap-2 px-3 py-1 border-none bg-gray-100 rounded-md shadow-sm text-gray-700 hover:text-purple-500 hover:border-purple-400 transition cursor-pointer">

                        {loading ? (
                            <>
                                <LoaderCircle className="w-5 h-5 animate-spin"/>
                                Downloading..
                            </>
                        ) :(
                            <>
                                <Download size={15} className="text-base"/>
                                Download
                            </>
                        )}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
                {/*display the income*/}
                {transactions?.map((income) => (
                    <TransactionInfoCard
                        key={income.id}
                        title={income.name}
                        icon={income.icon}
                        date={moment(income.date).format('DD/MM/YYYY')}
                        amount={income.amount}
                        type="income"
                        onDelete={() => onDelete(income.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default IncomeList;
