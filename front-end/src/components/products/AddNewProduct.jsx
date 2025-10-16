import { useState } from "react";

const AddNewProduct = ({ getAllProducts }) => {

    const [newProductImageSrc, setNewProductImageSrc] = useState("")
    const [newProductName, setNewProductName] = useState("")
    const [newProductPrice, setNewProductPrice] = useState("")
    const [newProductCount, setNewProductCount] = useState("")

    const newProductInfos = {
        image_src: newProductImageSrc,
        name: newProductName,
        price: newProductPrice,
        count: newProductCount
    }

    const emptyInputs = () => {
        setNewProductImageSrc("")
        setNewProductName("")
        setNewProductPrice("")
        setNewProductCount("")
    }

    const addNewProduct = (event) => {

        event.preventDefault()

        fetch('http://localhost:3000/api/products/new-product', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newProductInfos)
        })
            .then(res => res.json())
            .then(result => {
                console.log(result);
                getAllProducts()
                emptyInputs()
            })
    }

    return (
        <>
            <h2 className="text-2xl text-gray-700 mr-2">افزودن محصول جدید</h2>

            <div className="flex items-center justify-between bg-white p-3 rounded-xl mb-6 mt-4">
                <form className="flex itemd-center gap-2">
                    <input className="input" type="text" placeholder="آدرس عکس محصول را بنویسید" value={newProductImageSrc} onChange={(e) => setNewProductImageSrc(e.target.value)} />
                    <input className="input" type="text" placeholder="اسم محصول را بنویسید" value={newProductName} onChange={(e) => setNewProductName(e.target.value)} />
                    <input className="input" type="text" placeholder="قیمت محصول را بنویسید" value={newProductPrice} onChange={(e) => setNewProductPrice(e.target.value)} />
                    <input className="input" type="text" placeholder="موجودی محصول را بنویسید" value={newProductCount} onChange={(e) => setNewProductCount(e.target.value)} />
                </form>
                <button className="button px-10 py-2" onClick={addNewProduct}>ثبت محصول</button>
            </div>
        </>
    );
}

export default AddNewProduct;