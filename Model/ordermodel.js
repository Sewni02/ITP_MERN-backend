/*const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// `mongoose-sequence` package eka use karala auto-incrementing ID ekak hadanawa.
const AutoIncrement = require('mongoose-sequence')(mongoose);

const orderSchema = new Schema({
    orderId: {
        type: Number,
        unique: true
    },
    customerName: {
        type: String,
        required: true,
    },
    orderAmount: {
        type: Number,
        required: true,
    },
    billAmount: {
        type: Number,
        default: 0,
    },
    outstandingAmount: {
        type: Number,
        default: 0,
    },
    billPicture: {
        type: String,
    }
});

orderSchema.pre('save', function (next) {
    this.outstandingAmount = this.orderAmount - this.billAmount;
    next();
});

orderSchema.plugin(AutoIncrement, { inc_field: 'orderId' });

module.exports = mongoose.model("OrderModel", orderSchema);*/

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Order Schema
const orderSchema = new Schema({
    customerName: {
        type: String,
        required: true,
    },
    orderAmount: {
        type: Number,
        required: true,
    },
    billAmount: {
        type: Number,
        default: 0,
    },
    outstandingAmount: {
        type: Number,
        default: 0,
    },
    billPicture: {
        type: String, // Cloudinary URL
    },
});

// Save hook to auto-calc outstanding
orderSchema.pre("save", function (next) {
    this.outstandingAmount = this.orderAmount - this.billAmount;
    next();
});

module.exports = mongoose.model("Order", orderSchema);
