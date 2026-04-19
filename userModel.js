const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true
    },
    email:{
        type:String,
        unique: true
    },
    age:{
        type:Number,
        required: true
    }
}, {timestamps:true});


const Users = mongoose.model("user", userSchema);

module.exports = Users