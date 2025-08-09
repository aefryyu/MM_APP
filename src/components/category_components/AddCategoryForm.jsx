import {useEffect, useState} from "react";
import Input from "../materials/Input.jsx";
import EmojiPickerPopup from "../materials/EmojiPickerPopup.jsx";
import {LoaderCircle} from "lucide-react";

const AddCategoryForm = ({onAddCategory, initialCategoryData, isEditing, onEditCategory}) => {
    const [category, setCategory] = useState({
        name: "",
        type: "income",
        icon: ""
    })
    const [loading, setLoading] = useState(false)

    const categoryTypeOptions = [
        {value: "income", label: "Income"},
        {value: "expanse", label: "Expanse"},
    ]

    const handleChange = (key, value) => {
        setCategory({...category, [key]: value})
    }

    const handleSubmit = async () => {
        setLoading(true)
        try {
            if (isEditing) {
                if (typeof onEditCategory === 'function') {
                    await onEditCategory(category)
                } else {
                    console.error("onEditCategory is not a function")
                }
            } else {
                if (typeof onAddCategory === 'function') {
                    await onAddCategory(category)
                } else {
                    console.error("onAddCategory is not a function")
                }
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if(isEditing && initialCategoryData){
            setCategory(initialCategoryData)
        }else{
            setCategory({name: "", type: "income", icon: ""})
        }
    }, [isEditing, initialCategoryData]);

    return (
        <div className="p-4">

            <EmojiPickerPopup
                icon={category.icon}
                onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
            />

            <Input
                value={category.name}
                onChange={({target}) => handleChange("name", target.value)}
                label="Category Name"
                placeHolder="e.g., freelance, salary, groceries"
                type="text"
            />

            <Input
                label="Categiry Type"
                value={category.type}
                onChange={({target}) => handleChange("type", target.value)}
                isSelect={true}
                options={categoryTypeOptions}
            />

            <div className="flex justify-end mt-6">
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-purple-500 hover:bg-purple-700 text-white py-2 px-4 rounded-md text-sm font-medium cursor-pointer"
                >
                    {loading ? (
                        <div className="flex items-center justify-center">
                            <LoaderCircle className="w-5 h-5 animate-spin"/>
                            {isEditing ? "Updating.." : "Adding.."}
                        </div>
                    ) : (
                        <>
                            {isEditing ? "Update Category" : "Add Category"}
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default AddCategoryForm;
