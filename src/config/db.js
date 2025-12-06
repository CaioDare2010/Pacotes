const sql = require("mssql");
// Objeto com as configurações de acesso ao banco de dados.
const CONFIG ={
    user: 'sa',
    password:'123456789',
    server: 'localhost',
    database: 'LojaDB',
    options:{
        encrypt: true,
        trustServerCertificate: true //Ignora o erro de certificação autoassinado
    }
}

async function getConnection(){
    try {
        
        const pool = await sql.connect(CONFIG);
        return pool;
    } catch (error) {
        console.error('Erro na conexão SQL Serve:', error);
    }
}

module.exports ={sql, getConnection};