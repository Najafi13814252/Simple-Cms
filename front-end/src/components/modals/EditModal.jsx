import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const EditModal = ({ onClose, onSubmit, data, fields }) => {
    const [formData, setFormData] = useState({})

    // وقتی محصول تغییر کرد، input ها پر بشن
    useEffect(() => {
        if (data) {
            setFormData(data)
        }
    }, [data])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit(formData) 
    }

    return createPortal(
        <div className="bg-gray-400/50 backdrop-blur-xs w-full h-full flex justify-center items-center z-50 fixed top-0 font-dana">
            <div className="bg-white w-fit px-7 py-5 rounded-lg">
                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    {fields.map((field) => (
                        field.name === 'address' || field.name === 'body' ? (
                            <textarea cols="2" className="input" key={field.name} name={field.name} value={formData[field.name]} onChange={handleChange} placeholder={field.label} />
                        ) : (
                            <input type="text" className="input" key={field.name} name={field.name} value={formData[field.name]} onChange={handleChange} placeholder={field.label} />
                        )
                    ))}
                    <div className="flex gap-2 mt-4">
                        <button type="submit" className="px-6 py-2 bg-gray-300 rounded-lg cursor-pointer text-xl">ثبت تغییرات</button>
                        <button type="button" className="px-6 py-2 bg-blue-900 rounded-lg text-white cursor-pointer text-xl" onClick={onClose}>لغو</button>
                    </div>
                </form>
            </div>
        </div>,
        document.getElementById("modals-root")
    )
}

export default EditModal
