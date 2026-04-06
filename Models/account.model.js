const mongoose = require('mongoose')

const AccountSchema = new mongoose.Schema({
    _id:{type:mongoose.Schema.Types.ObjectId, ref:'user'},
    accountName:{type:String, required:true},
    accountNumber:{type:Number, required:true, unique:true},
    accountAmount:{type:Number, required:true},
}, {timestamps:true, strict:'throw'})

const AccountModel = mongoose.model('account', AccountSchema)

module.exports = AccountModel