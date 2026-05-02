const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = 3000;

/* Middleware */
app.use(cors());
app.use(express.json());

/* Static Files */
app.use(express.static(path.join(__dirname, "public")));

/* MongoDB */
mongoose.connect("mongodb://127.0.0.1:27017/inventoryDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* Routes */
app.use("/products", productRoutes);

/* Start Server */
app.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});