const mysql = require('mysql')

const simpleCmsDB = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'simple-cms'
})

module.exports = simpleCmsDB