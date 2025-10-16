import { createPortal } from "react-dom";

const DeleteModal = ({ cancelAction, submitAction }) => {
    return createPortal ( 
        <>
            <div className="bg-gray-400/50 backdrop-blur-xs w-full h-full flex justify-center items-center z-50 fixed top-0 font-dana">
                <div className="bg-white w-fit px-16 py-5 rounded-lg">
                    <h1 className="text-2xl pb-5">آیا از حذف اطمینان دارید؟</h1>
                    <div className="flex justify-around">
                        <button className="px-8 py-2 bg-gray-300 rounded-lg cursor-pointer text-xl" onClick={submitAction}>بله</button>
                        <button className="px-8 py-2 bg-red-500 rounded-lg text-white cursor-pointer text-xl" onClick={cancelAction}>خیر</button>
                    </div>
                </div>
            </div>
        </>,
        document.getElementById("modals-root")
     );
}
 
export default DeleteModal;