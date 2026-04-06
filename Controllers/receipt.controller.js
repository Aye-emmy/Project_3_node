const AccountModel = require("../Models/account.model")
const ReceiptModel = require("../Models/receipt.model")

const getReceipt = async (req, res) => {
    const { id } = req.user

    

    try {
        const name = await AccountModel.findById(id)
        const accountNumber = name.accountNumber
        const fromAccountNumber = accountNumber
        const toAccountNumber = accountNumber
        
        const userReceipt = await ReceiptModel.find({$or:[ {fromAccountNumber}, {toAccountNumber} ]}).populate('fromAccountNumber', " _id fromAccountName fromAccountNumber toAccountName toAccountNumber createdBy amount date time").populate('toAccountNumber', " _id fromAccountName fromAccountNumber toAccountName toAccountNumber createdBy amount date time")


        res.status(200).send({
            message: 'Receipt Successfully Fetched',
            data: userReceipt
        })
    } catch (error) {
        console.log(error);
        res.status(403).send({
            message: "User's Receipt Cannot Be fetched at the Moment"
        })

    }
}

const getSingleReceipt = async (req, res) => {
    const { id } = req.params   

    const _id = id
    

    try {
        const singleReceipt = await ReceiptModel.findById({_id})

        if (!singleReceipt) {
            res.status(404).send({
                message: 'Receipt Not Found'
            })
            return;
        }

        res.status(200).send({
            message: 'Receipt Successfully Fetched',
            data: singleReceipt
        })

    } catch (error) {
        console.log(error);
        res.status(403).send({
            message: "Receipt Cannot Be fetched at the Moment"
        })
        
    }
}

const getAllReceipt = async (req, res) => {
    const { role } = req.user

    try {
        const AllReceipt = await ReceiptModel.find()

        if ( role !== "admin" ) {
            res.status(403).send({
                message: 'Forbidden Request By User'
            })
            return;
        }

        res.status(200).send({
            message: 'All Receipts Fetched Successfully',
            data: AllReceipt
        })
    } catch (error) {
        console.log(error);
        res.status(400).send({
            message: 'Receipts Can not be Fetched at the Moment'
        })

    }
}

module.exports = {
    getReceipt,
    getAllReceipt,
    getSingleReceipt
}