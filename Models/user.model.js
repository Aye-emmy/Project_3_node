const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    fullName:{type:String, required:true},
    phoneNumber:{type:Number, required:true, unique:true},
    accountNumber:{type:Number, required:true, unique:true},
    email:{type:String, required:true, unique:true},
    password:{type:String, required:true},
    role:{type:String, enum:['admin', 'user'], default:'user'},
    profilePicture:{type:String}
}, {timestamps:true, strict:"throw"})

const UserModel = mongoose.model("user", UserSchema)

module.exports=UserModel