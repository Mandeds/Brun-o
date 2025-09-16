import mysql from 'mysql/promise'

const connection = await mysql.createConnection({
    host: 'local',
    User: 'root',
    password: '1234',
    database: 'brunao'

});

module.exports = connection;