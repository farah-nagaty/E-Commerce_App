//Dot Env
require("dotenv").config();
//Express
const express = require("express");
const app = express();
//Middleware
app.use(express.json());
//Port
const port = process.env.PORT || 5000;
//Database Connection
const mongoose = require ("mongoose");
async function DB_Connection() {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("Database Connected!");
    } catch (error) {
        console.log(error);
    }
}
DB_Connection();
//Server Running "Listen"
app.listen(port, () => {
    console.log(`Server Is Running on Port ${port}`);
})