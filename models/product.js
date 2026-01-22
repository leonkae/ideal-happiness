const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name :{
        type: String,
        required: [true, 'Product name required'],
        trim:   true,
    },
    description: {
        type: String,
        required: [true, 'Description required'],
        trim: true,
    },
    price:{
        type: Number,
        required: [true, 'Price is required'],
        min:0,
    },
    stock:{
        type: Number,
        required: true,
        min:0,
        default:0,
    },
    category:{
        type: String,
        trim: true,
    },
    imageUrl:{
        type: String,
        trim: true,
    },
    createdAt:{
        type:Date,
        default:Date.now,
    }
})

module.exports = mongoose.model('Product', productSchema);