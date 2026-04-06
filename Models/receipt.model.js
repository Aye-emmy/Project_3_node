const mongoose = require('mongoose')

const ReceiptSchema = new mongoose.Schema({
    createdBy:{type:mongoose.Schema.Types.ObjectId, ref:'user'},
    fromAccountName:{type:String, required:true},
    fromAccountNumber:{type:Number, required:true},
    toAccountName:{type:String, required:true},
    toAccountNumber:{type:Number, required:true},
    amount:{type:Number, required:true},
    date:{type:String, required:true},
    time:{type:String, required:true}
}, {timestamps:true, strict:'throw'})

const ReceiptModel = mongoose.model("receipt", ReceiptSchema)
module.exports = ReceiptModel