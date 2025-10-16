import { useState } from "react";
import DeleteModal from "../modals/DeleteModal";
import EditModal from "../modals/EditModal";

const ProductsTable = ({ products, getAllProducts }) => {

    const [showDeleteModal, setShowDeletewModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [productID, setProductID] = useState(null)
    const [selectedProduct, setSelectedProduct] = useState(null)

    const deleteModalSubmitAction = () => {
        fetch(`http://localhost:3000/api/products/delete/${productID}`, {
            method: 'DELETE'
        }).then(res => res.json())
            .then(result => {
                console.log(result);
                setShowDeletewModal(false)
                getAllProducts()
            })
    }

    const updateProductInfos = (updatedProduct) => {
        fetch(`http://localhost:3000/api/products/edit/${productID}`, {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedProduct)
        }).then(res => res.json())
            .then(result => {
                console.log(result);
                setShowEditwModal(false)
                getAllProducts()
            })
    }

    return (
        <>
            <div className="bg-white rounded-xl overflow-x-auto lg:overflow-visible">
                <table className="w-full text-right">
                    <thead>
                        <tr className="border-b border-b-gray-300">
                            <td scope="col" className="px-20 py-3">عکس</td>
                            <td scope="col" className="px-12 py-3">اسم</td>
                            <td scope="col" className="px-12 py-3">قیمت(تومان)</td>
                            <td scope="col" className="px-12 py-3">موجودی</td>
                            <td scope="col" className="px-12 py-3"></td>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr className="border-b border-b-gray-200" key={product.id}>
                                <td className="px-12 py-4">
                                    <img className="w-16 md:w-32 max-w-full max-h-full" src={`/images/${product.image_src}`} alt={product.name} loading="lazy" />
                                </td>
                                <td className="px-12 py-4">{product.name}</td>
                                <td className="px-12 py-4 whitespace-nowrap">{(product.price).toLocaleString('fa-IR')}</td>
                                <td className="px-12 py-4">{(product.count).toLocaleString('fa-IR')}</td>
                                <td className="px-12 py-4">
                                    <div className="flex gap-1 justify-end">
                                        <button className="button px-6 py-2" onClick={() => {
                                            setShowDeletewModal(true)
                                            setProductID(product.id)
                                        }}>حذف</button>
                                        <button className="button px-4 py-2" onClick={() => {
                                            setShowEditModal(true)
                                            setProductID(product.id)
                                            setSelectedProduct(product)
                                        }}>ویرایش</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {showDeleteModal && (
                <DeleteModal
                    cancelAction={() => setShowDeletewModal(false)}
                    submitAction={deleteModalSubmitAction} />
            )}
            {showEditModal && (
                <EditModal
                    onClose={() => setShowEditModal(false)}
                    onSubmit={updateProductInfos}
                    data={selectedProduct}
                    fields={[
                        { name: "image_src", label: "آدرس عکس جدید را بنویسید" },
                        { name: "name", label: "نام محصول جدید را بنویسید" },
                        { name: "price", label: "قیمت محصول جدید را بنویسید" },
                        { name: "count", label: "موجودی محصول جدید را بنویسید" }
                    ]} />
            )}
        </>
    );
}

export default ProductsTable;