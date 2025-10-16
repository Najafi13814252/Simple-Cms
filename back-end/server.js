const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const productRoutes = require('./routes/productsRoutes')
const usersRoutes = require('./routes/usersRoutes')
const commentsRoutes = require('./routes/commentsRoutes')

const app = express()

app.use(bodyParser.json())
app.use(cors())

app.use('/api/products', productRoutes)
app.use('/api/users', usersRoutes)
app.use('/api/comments', commentsRoutes)

app.listen(3000)