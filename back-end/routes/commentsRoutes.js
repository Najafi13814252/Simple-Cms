const express = require('express')
const simpleCmsDB = require('./../db/simpleCmsDB')

const commentRoutes = express.Router()

commentRoutes.get('/', (req, res) => {
    let getAllComments = `SELECT * FROM comments`
    simpleCmsDB.query(getAllComments, (err, result) => {
        if (err) {
            console.log('Get comments faild!', err)
            res.send(null)
        } else {
            console.log('All Comments')
            res.send(JSON.stringify(result))
        }
    })
})

commentRoutes.delete('/delete/:commentID', (req, res) => {
    let commentID = req.params.commentID
    let deleteCommentByID = `DELETE FROM comments WHERE id = ${commentID}`
    simpleCmsDB.query(deleteCommentByID, (err, result) => {
        if (err) {
            console.log('Delete comment faild!', err)
            res.send(null)
        } else {
            console.log('Comment deleted')
            res.send(JSON.stringify(result))
        }
    })
})

commentRoutes.put('/edit/:commentID', (req, res) => {
    let commentID = req.params.commentID
    let editCommentByID = `UPDATE comments SET body='${req.body.body}' WHERE id = ${commentID}`
    simpleCmsDB.query(editCommentByID, (err, result) => {
        if (err) {
            console.log('Edit comment faild!', err)
            res.send(null)
        } else {
            console.log('Comment edited')
            res.send(JSON.stringify(result))
        }
    })
})


module.exports = commentRoutes