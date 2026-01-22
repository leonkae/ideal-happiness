require("dotenv").config();

const bodyParser = require("body-parser");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const connectDb = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

const hostname = process.env.HOST;
const port = process.env.PORT;

const Products = require("./models/product");

connectDb();

app.get("/", (req, res) => {
  res.send("The APi is running");
});

app.get("/api/products", async (req, res) => {
  try {
    const products = await Products.find();
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/api/products", async (req, res) => {
    try{
        const newProduct = new Products(req.body);
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct)
    }catch(error) {
        console.error("Error saving Product:" , error);
        res.status(500).json({message : 'Internal server error'})
    }
})


app.listen(port, () => {
  console.log(`server is running at http://${hostname}:${port}/`);
});
