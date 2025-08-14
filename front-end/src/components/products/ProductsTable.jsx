import { useState } from "react";
import DeleteModal from "../modals/DeleteModal";
import EditModal from "../modals/EditModal";

const ProductsTable = ({ products }) => {

    const [showDeleteModal, setShowDeletewModal] = useState(false)
    const [showEditModal, setShowEditwModal] = useState(false)

    return (
        <>
            <div className="bg-white rounded-xl">
                <table className="w-full text-right">
                    <thead>
                        <tr className="border-b border-b-gray-300">
                            <th scope="col" className="px-20 py-3">عکس</th>
                            <th scope="col" className="px-12 py-3">اسم</th>
                            <th scope="col" className="px-12 py-3">قیمت(تومان)</th>
                            <th scope="col" className="px-12 py-3">موجودی</th>
                            <th scope="col" className="px-12 py-3"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr className="border-b border-b-gray-200" key={product.id}>
                                <td className="px-12 py-4">
                                    <img className="max-w-28" src={`/images/${product.image}`} alt={product.name} loading="lazy"/>
                                </td>
                                <td className="px-12 py-4">{product.name}</td>
                                <td className="px-12 py-4 whitespace-nowrap">{(product.price).toLocaleString('fa-IR')}</td>
                                <td className="px-12 py-4">{(product.number).toLocaleString('fa-IR')}</td>
                                <td className="px-12 py-4">
                                    <div className="flex gap-1 justify-end">
                                        {/* <button className="button px-4 py-2">جزئیات</button> */}
                                        <button className="button px-6 py-2" onClick={() => setShowDeletewModal(true)}>حذف</button>
                                        <button className="button px-4 py-2" onClick={() => setShowEditwModal(true)}>ویرایش</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            { showDeleteModal && (
                <DeleteModal onClose={() => setShowDeletewModal(false)}/>
            ) }
            { showEditModal && (
                <EditModal onClose={() => setShowEditwModal(false)}/>
            )  }
        </>
    );
}

export default ProductsTable;