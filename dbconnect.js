const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    port: 3000, 
    password: "",
    database: "tvet"
});

connection.connect((err) => {
    if (err) {
        console.log("❌ Connection failed:", err.stack);
    } else {
        console.log("✅ Connected to tvet successfully");
    }
});

module.exports = connection;
