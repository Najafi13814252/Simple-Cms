import { useState } from "react";
import AddNewProduct from "./AddNewProduct";
import ProductsTable from "./ProductsTable";
import ErrorBox from "../ErrorBox";

const Products = () => {

    const [products] = useState([
        {id: 1, name: 'اپل واچ', image: 'apple-watch.png', price: 123000000, number: 12},
        {id: 2, name: 'مک', image: 'imac.png', price: 56000000, number: 8},
        {id: 3, name: 'آیفون 12', image: 'iphone-12.png', price: 96000000, number: 17}
    ])

    return ( 
        <>
            <AddNewProduct />
            <ErrorBox msg="محصولی"/>
            <ProductsTable products={products}/>
        </>
     );
}
 
export default Products;