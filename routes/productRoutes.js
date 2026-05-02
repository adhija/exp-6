const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

/* ADD PRODUCT */
router.post("/", async (req, res) => {

    try {

        const product = new Product(req.body);
        await product.save();

        res.json(product);

    } catch (err) {

        res.status(500).json(err);

    }

});

/* GET ALL PRODUCTS */
router.get("/", async (req, res) => {

    try {

        const search = req.query.search || "";

        const products = await Product.find({
            name: { $regex: search, $options: "i" }
        });

        res.json(products);

    } catch (err) {

        res.status(500).json(err);

    }

});

/* UPDATE PRODUCT */
router.put("/:id", async (req, res) => {

    try {

        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updated);

    } catch (err) {

        res.status(500).json(err);

    }

});

/* DELETE PRODUCT */
router.delete("/:id", async (req, res) => {

    try {

        await Product.findByIdAndDelete(req.params.id);

        res.json({ message: "Deleted" });

    } catch (err) {

        res.status(500).json(err);

    }

});

module.exports = router;