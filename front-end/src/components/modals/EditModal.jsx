import { createPortal } from "react-dom";

const EditModal = ({ onClose }) => {
    return createPortal(
        <>
            <div className="bg-gray-400/50 backdrop-blur-xs w-full h-full flex justify-center items-center z-50 fixed top-0 font-morabba">
                <div className="bg-white w-fit px-7 py-5 rounded-lg">
                    <form className="flex flex-col gap-4">
                        <input className="input" type="text" placeholder="اسم جدید را بنویسید" />
                        <input className="input" type="text" placeholder="قیمت جدید را بنویسید" />
                        <input className="input" type="text" placeholder="موجودی جدید را بنویسید" />
                        <input className="input" type="text" placeholder="آدرس عکس جدید را بنویسید" />
                        <div className="flex gap-2 mt-4">
                            <button className="px-6 py-2 bg-gray-300 rounded-lg cursor-pointer text-xl">ثبت تغییرات</button>
                            <button className="px-6 py-2 bg-blue-900 rounded-lg text-white cursor-pointer text-xl" onClick={onClose}>لغو</button>
                        </div>
                    </form>
                </div>
            </div>
        </>,
        document.getElementById("modals-root")
    );
}

export default EditModal;