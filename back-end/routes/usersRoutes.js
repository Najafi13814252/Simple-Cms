const express = require('express')
const simpleCmsDB = require('./../db/simpleCmsDB')

const userRoutes = express.Router()

userRoutes.get('/', (req, res) => {
    let getAllUsers = `SELECT * FROM users`
    simpleCmsDB.query(getAllUsers, (err, result) => {
        if (err) {
            console.log('Get users faild!', err)
            res.send(null)
        } else {
            console.log('All Users')
            res.send(JSON.stringify(result))
        }
    })
})

userRoutes.delete('/delete/:userID', (req, res) => {
    let userID = req.params.userID
    let deleteUserByID = `DELETE FROM users WHERE id = ${userID}`
    simpleCmsDB.query(deleteUserByID, (err, result) => {
        if (err) {
            console.log('Delete user faild!', err)
            res.send(null)
        } else {
            console.log('User deleted')
            res.send(JSON.stringify(result))
        }
    })
})

userRoutes.put('/edit/:userID', (req, res) => {
    let userID = req.params.userID
    let editUserByID = `UPDATE users SET fullname='${req.body.fullname}', username='${req.body.username}', password='${req.body.password}', email='${req.body.email}', phone='${req.body.phone}', city='${req.body.city}', address='${req.body.address}' WHERE id = ${userID}`
    simpleCmsDB.query(editUserByID, (err, result) => {
        if (err) {
            console.log('Edit user faild!', err)
            res.send(null)
        } else {
            console.log('User edited')
            res.send(JSON.stringify(result))
        }
    })
})

module.exports = userRoutes