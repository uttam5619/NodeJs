const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const { User } = require('./user.Model');


const followUserSchema = new Schema({
    user:{
        type: Schema.Types.ObjectId,
        ref: 'User',
    },
    followers:[
        {
            type: Schema.Types.ObjectId,
            ref: 'User',
        },
    ],
    follwing:[
        {
            type: Schema.Types.ObjectId,
            ref: 'User',
        }
    ]
})