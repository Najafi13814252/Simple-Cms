import { createPortal } from "react-dom";

const DetailModal = ({ onClose, commentBody }) => {
    return createPortal(
        <div className="bg-gray-400/50 backdrop-blur-xs w-full h-full flex justify-center items-center z-50 fixed top-0 font-dana">
            <div className="bg-white w-fit px-7 py-5 rounded-lg">
                <div className="flex flex-col gap-4">
                    <p className="max-w-72">{commentBody}</p>
                    <button type="button" className="px-6 py-2 bg-blue-900 rounded-lg text-white cursor-pointer text-xl" onClick={onClose}>بستن</button>
                </div>
            </div>
        </div>,
        document.getElementById("modals-root")
    )
}

export default DetailModal;