const express = require("express");

const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema(
    {
    shortId: {
        type : String,
        required : true, 
        unique : true,
    }, 
    originalUrl : {
        type : String,
        required : true,
    },
    clicks : {
        type : Number,
        default : 0,
    },
    isActive : {
        type : Boolean,
        default : true,

    },

},
);
const URL = mongoose.model("URL", urlSchema);
module.exports = URL;