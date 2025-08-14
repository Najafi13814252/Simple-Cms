const AddNewProduct = () => {
    return (
        <>
            <h2 className="text-2xl text-gray-700 mr-2">افزودن محصول جدید</h2>

            <div className="flex items-center justify-between bg-white p-3 rounded-xl mb-6 mt-4">
                <form className="flex itemd-center gap-2">
                    <input className="input" type="text" placeholder="اسم محصول را بنویسید" />
                    <input className="input" type="text" placeholder="قیمت محصول را بنویسید" />
                    <input className="input" type="text" placeholder="موجودی محصول را بنویسید" />
                    <input className="input" type="text" placeholder="آدرس عکس محصول را بنویسید" />
                    {/* <input className="product-input" type="text" placeholder="میزان محبوبیت محصول را بنویسید" />
                <input className="product-input" type="text" placeholder="میزان فروش محصول را بنویسید" />
                <input className="product-input" type="text" placeholder="تعداد رنگ‌بندی محصول را بنویسید" /> */}
                </form>
                <button className="button px-10 py-2">ثبت محصول</button>
            </div>
        </>
    );
}

export default AddNewProduct;