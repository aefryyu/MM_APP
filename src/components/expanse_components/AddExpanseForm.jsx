import {useEffect, useState} from 'react';
import EmojiPickerPopup from "../materials/EmojiPickerPopup.jsx";
import Input from "../materials/Input.jsx";
import {LoaderCircle} from "lucide-react";

const AddExpanseForm = ({onAddExpanse, categories}) => {
    const [expanse, setExpanse] = useState({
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
        setExpanse({...expanse, [key]: value})
    }

    const handleAddExpanse = async () => {
        setLoading(true)
        try{
            await onAddExpanse(expanse)
        }finally {
            setLoading(false)
        }
    }

    useEffect(()=> {
        if(categories.length > 0 && !expanse.categoryId){
            setExpanse((prev) => ({...prev, categoryId: categories[0].id}))
        }
    }, [categories, expanse.categoryId])

    return (
        <div>
            <EmojiPickerPopup
                icon={expanse.icon}
                onSelect={(selectedIcon) => handleChange('icon', selectedIcon)}
            />

            <Input
                value={expanse.name}
                onChange={({target}) => handleChange("name", target.value)}
                label="Expanse Resources"
                placeHolder="e.g., Salary, Frelance, Bonus"
                type="text"
            />

            <Input
                value={expanse.categoryId}
                onChange={({target}) => handleChange("categoryId", target.value)}
                label="Category"
                isSelect={true}
                options={categoryOptions}
            />

            <Input
                value={expanse.amount}
                onChange={({target}) => handleChange("amount", target.value)}
                label="Amount"
                placeHolder="e.g., 500.00"
                type="number"
            />

            <Input
                value={expanse.date}
                onChange={({target}) => handleChange("date", target.value)}
                label="Date"
                placeHolder=""
                type="date"
            />

            <div className="flex justify-end mt-6">
                <button
                    type="button"
                    onClick={handleAddExpanse}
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
                            Add Expanse
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default AddExpanseForm;
