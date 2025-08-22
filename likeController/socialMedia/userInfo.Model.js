const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const userInfoSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
    },
    allPosts:[
        {
            type: Schema.Types.ObjectId,
            ref: 'Post',  
        }
    ],
    LikedPosts:[
        {
            type: Schema.Types.ObjectId,
            ref: 'Post',  
        }
    ],
    DislikedPosts:[
        {
            type: Schema.Types.ObjectId,
            ref: 'Post',  
        }
    ]
},{timestamps: true});

export const UserInfo = mongoose.model('UserInfo', userInfoSchema);