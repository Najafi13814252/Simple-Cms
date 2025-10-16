const express = require('express')
const simpleCmsDB = require('./../db/simpleCmsDB')

const productRoutes = express.Router()

productRoutes.get('/', (req, res) => {
    let getAllProducts = `SELECT * FROM products`
    simpleCmsDB.query(getAllProducts, (err, result) => {
        if (err) {
            console.log('Get products faild!', err)
            res.send(null)
        } else {
            console.log('All Products')
            res.send(JSON.stringify(result))
        }
    })
})

productRoutes.post('/new-product', (req, res) => {
    let addNewProduct = `INSERT INTO products VALUES (NULL, "${req.body.image_src}", "${req.body.name}", "${req.body.price}", "${req.body.count}")`
    simpleCmsDB.query(addNewProduct, (err, result) => {
        if (err) {
            console.log('Add product faild!', err)
            res.send(null)
        } else {
            console.log('Product Added')
            res.send(true)
        }
    })
})

productRoutes.delete('/delete/:productID', (req, res) => {
    let productID = req.params.productID
    let deleteProductByID = `DELETE FROM products WHERE id = ${productID}`
    simpleCmsDB.query(deleteProductByID, (err, result) => {
        if (err) {
            console.log('Delete product faild!', err)
            res.send(null)
        } else {
            console.log('Product deleted')
            res.send(JSON.stringify(result))
        }
    })
})

productRoutes.put('/edit/:productID', (req, res) => {
    let productID = req.params.productID
    let editProductByID = `UPDATE products SET image_src='${req.body.image_src}', name='${req.body.name}', price='${req.body.price}', count='${req.body.count}' WHERE id = ${productID}`
    simpleCmsDB.query(editProductByID, (err, result) => {
        if (err) {
            console.log('Edit product faild!', err)
            res.send(null)
        } else {
            console.log('Product edited')
            res.send(JSON.stringify(result))
        }
    })
})

module.exports = productRoutes