import mysql from "mysql2/promise";
import "dotenv/config";

const db = await mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "",
    database: "loja_virtual"
});

console.log("Banco conectado!");

export default db;