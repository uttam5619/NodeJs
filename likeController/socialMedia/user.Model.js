const mongoose = require('mongoose');
const Schema=require('mongoose').Schema;

const userSchema = new Schema({
    
    name: {
        type: String,
        required: true,
    },
    userName:{
        type: String
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
},{ timestamps: true });

export const User = mongoose.model('User', userSchema);