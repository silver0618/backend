const {Client} = require ('pg');

async function getConnection (){

    const client  = new Client({
    host: 'localhost',
    port: 5432,
    user: 'user',
    password: 'admin123',
    database: 'my_store'

});
await client.connect();//hacemos la conexion
return client;//retornamos la conexion
}
module.exports={getConnection};



