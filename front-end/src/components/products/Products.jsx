import { useEffect, useState } from "react";
import AddNewProduct from "./AddNewProduct";
import ProductsTable from "./ProductsTable";
import ErrorBox from "../ErrorBox";

const Products = () => {

    const [allProducts, setAllProducts] = useState([])

    useEffect(() => {
        getAllProducts()
    }, [])

    const getAllProducts = () => {
        fetch('http://localhost:3000/api/products/')
            .then(res => res.json())
            .then(data => setAllProducts(data))
    }

    return (
        <>
            <AddNewProduct getAllProducts={getAllProducts}/>
            {allProducts.length ? (<ProductsTable products={allProducts} getAllProducts={getAllProducts} />) : (<ErrorBox msg="محصولی" />)}
        </>
    );
}

export default Products;