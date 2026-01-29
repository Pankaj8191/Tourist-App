const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
    _id:{
        type:Schema.Types.ObjectId
    },
    username: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    avatar: {
        type: String,
        default: 'https://picsum.photos/200/300'
    }},
    {
        timestamps: true
    });

const destinationSchema = new Schema({
    _id: {
        type: Schema.Types.ObjectId
    },
    name: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    tags: {
        type: []
    },
},
{
    timestamps: true
})

const postSchema = new Schema({
    _id: {
        type: Schema.Types.ObjectId
    },
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    images: {
        type: String,
    },
    authorId: {
        type: _id,
        ref: User
    },
    destinationId: {
        type: _id,
        ref: User
    },
    upvotes: {
        type: Number
    },
    downvotes: {
        type: Number
    }},{
        timestamps: true
    }
});

const User = mongoose.model('User', userSchema);
const Destination = mongoose.model('Destination', destinationSchema);
const Post = mongoose.model('Post', postSchema);

export {User,Destination,Post}