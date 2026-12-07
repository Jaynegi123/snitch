import mongoose from 'mongoose'
import priceSchema from './pricemodel.js';


const productSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    price: {
        type: priceSchema,
        required: true
    },
    images: [{
        url: {
            type: String,
            required: true,
        },
        _id: false
    }],
    varient: [{
        images: [{
            url: {
                type: String,
                required: true
            }
        }],
        stock: {
            type: Number,
            default: 0
        },
        attribute: {
            type: Map,
            of: String
        },
        price: {
            amount: {
                type: Number,
            },
            currency: {
                type: String,
                enum: ["USD", "INR", "EUR", "GBP", "JPY"],
                default: "INR"
            }
        }
    }]
}, { timestamps: true })

const productmodel = mongoose.model('product', productSchema);

export default productmodel;