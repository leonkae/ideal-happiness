require('dotenv').config();

const bodyParser = require('body-parser')
const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors")

const connectDb = require('./config/db')

const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

const hostname = process.env.HOST;
const port = process.env.PORT;


connectDb()

app.get('/',(req,res) => {
    res.send("The APi is running");
})

app.listen(port,() =>{
    console.log(`server is running at http://${hostname}:${port}/`)
})