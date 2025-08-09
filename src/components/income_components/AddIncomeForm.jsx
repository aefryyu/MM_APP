import {useEffect, useState} from "react";
import EmojiPickerPopup from "../materials/EmojiPickerPopup.jsx";
import Input from "../materials/Input.jsx";
import {LoaderCircle} from "lucide-react";


const AddIncomeForm = ({onAddIncome, categories}) => {
    const [income, setIncome] = useState({
        name: "",
        amount: "",
        date: new Date().toISOString().split("T")[0],
        icon: "",
        categoryId: ""
    });

    const [loading, setLoading] = useState(false)

    const categoryOptions = categories.map((category) => ({
        value: category.id,
        label: category.name,
    }))

    const handleChange = (key, value) => {
        setIncome({...income, [key]: value})
    }

    const handleAddIncome = async () => {
        setLoading(true)
        try{
            await onAddIncome(income)
        }finally {
            setLoading(false)
        }
    }

    useEffect(()=> {
        if(categories.length > 0 && !income.categoryId){
            setIncome((prev) => ({...prev, categoryId: categories[0].id}))
        }
    }, [categories, income.categoryId])

    return (
        <div>
            <EmojiPickerPopup
                icon={income.icon}
                onSelect={(selectedIcon) => handleChange('icon', selectedIcon)}
            />

            <Input
                value={income.name}
                onChange={({target}) => handleChange("name", target.value)}
                label="Income Resources"
                placeHolder="e.g., Salary, Frelance, Bonus"
                type="text"
            />

            <Input
                value={income.categoryId}
                onChange={({target}) => handleChange("categoryId", target.value)}
                label="Category"
                isSelect={true}
                options={categoryOptions}
            />

            <Input
                value={income.amount}
                onChange={({target}) => handleChange("amount", target.value)}
                label="Amount"
                placeHolder="e.g., 500.00"
                type="number"
            />

            <Input
                value={income.date}
                onChange={({target}) => handleChange("date", target.value)}
                label="Date"
                placeHolder=""
                type="date"
            />

            <div className="flex justify-end mt-6">
                <button
                    type="button"
                    onClick={handleAddIncome}
                    disabled={loading}
                    className="btn-primary"
                >
                    {loading ? (
                        <div className="flex items-center justify-center">
                            <LoaderCircle className="w-5 h-5 animate-spin"/>
                            Adding
                        </div>
                    ) : (
                        <>
                            Add Income
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default AddIncomeForm;
