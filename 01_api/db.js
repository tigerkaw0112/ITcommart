// db.js
const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    port: 3306, 
    user: 'root',
    password: '',
    database: 'it_shop_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const db = pool.promise();

module.exports = db;
