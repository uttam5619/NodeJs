const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const { User } = require('./user.Model');
const { Post } = require('./post.Model');

const likeSchema = new Schema({
    likedOnPost: {
        type: Schema.Types.ObjectId,
        ref: 'Post',
    },
    like: {
        type: Number
    },
    dislike: {
        type: Number
    },
    LikedBy:[
        {
            type: Schema.Types.ObjectId,
            ref: 'User',
        },
    ],
    DislikedBy:[
        {
            type: Schema.Types.ObjectId,
            ref: 'User',
        },
    ]
},{timestamps: true});

const Like = mongoose.model('Like', likeSchema);
module.exports = Like;