const express = require("express");
const bodyParser = require("body-parser");
const productRoute = require("./routes/productRoute.js");
require("dotenv").config();


const app = express();

app.use("/api/products",productRoute);


const port = process.env.PORT
app.listen(port,()=>{
    console.log(`Server started at http://localhost:${port}`)
});