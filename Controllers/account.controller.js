const AccountModel = require("../Models/account.model");
const ReceiptModel = require("../Models/receipt.model");

const transfer = async (req, res) => {
    const { amount, accountNumber } = req.body;
    const { id } = req.user;

    if (!amount || amount <= 0) {
        return res.status(400).send({
            message: 'Invalid amount'
        });
    }

    const session = await AccountModel.startSession();

    try {
        session.startTransaction();
        const senderAccount = await AccountModel.findById(id).session(session);

        if (!senderAccount) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).send({
                message: 'Sender account not found'
            });
        }

        if (senderAccount.accountAmount < amount) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).send({
                message: 'Insufficient balance'
            });
        }

        const receiverAccount = await AccountModel.findOne({ accountNumber }).session(session);
        if (!receiverAccount) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).send({
                message: 'Receiver account not found'
            });
        }

        if (senderAccount.accountNumber === accountNumber) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).send({
                message: 'Cannot transfer to your own account'
            });
        }

        const senderAccountAmount = senderAccount.accountAmount - amount;
        const receiverAccountAmount = receiverAccount.accountAmount + amount;
        const newSenderAccount = await AccountModel.findByIdAndUpdate( id, { accountAmount: senderAccountAmount });
        const newReceiverAccount = await AccountModel.findOneAndUpdate( { accountNumber }, { accountAmount: receiverAccountAmount });

        const transactionReceipt = await ReceiptModel.create({
            createdBy: id,
            fromAccountName: senderAccount.accountName,
            fromAccountNumber: senderAccount.accountNumber,
            toAccountName: receiverAccount.accountName,
            toAccountNumber: receiverAccount.accountNumber,
            amount: amount,
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString()
        });

        await session.commitTransaction();
        session.endSession();

        res.status(200).send({
            message: 'Transfer Successful',
            data: transactionReceipt[0]
        });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();

        console.error('Transaction error:', error);
        res.status(400).send({
            message: 'Transaction Failed',
            error: error.message
        });
    }
};

const withdrawal = async (req, res)=>{
    const { amount } = req.body;
    const { id } = req.user;

    if (!amount || amount <= 0) {
        return res.status(400).send({
            message: 'Invalid amount'
        });
    }

    const session = await AccountModel.startSession();

    try {
        session.startTransaction();
        const senderAccount = await AccountModel.findById(id).session(session);

        if (!senderAccount) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).send({
                message: 'Sender account not found'
            });
        }

        if (senderAccount.accountAmount < amount) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).send({
                message: 'Insufficient balance'
            });
        }

        const accountNumber = 8000000000
        const receiverAccount = await AccountModel.findOne({ accountNumber }).session(session);
        
        if (!receiverAccount) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).send({
                message: 'Withdrawal account not found'
            });
        }

        if (senderAccount.accountNumber === accountNumber) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).send({
                message: 'Cannot transfer to your own account'
            });
        }

        const senderAccountAmount = senderAccount.accountAmount - amount;
        const receiverAccountAmount = receiverAccount.accountAmount + amount;
        const newSenderAccount = await AccountModel.findByIdAndUpdate( id, { accountAmount: senderAccountAmount });
        const newReceiverAccount = await AccountModel.findOneAndUpdate( { accountNumber }, { accountAmount: receiverAccountAmount });

        const transactionReceipt = await ReceiptModel.create({
            createdBy: id,
            fromAccountName: senderAccount.accountName,
            fromAccountNumber: senderAccount.accountNumber,
            toAccountName: 'Withdrawal',
            toAccountNumber: 0,
            amount: amount,
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString()
        });

        await session.commitTransaction();
        session.endSession();

        res.status(200).send({
            message: 'Withdrawal Successful. Kindly proceed to the Cashier for your Money',
        });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();

        console.error('Withdrawal error:', error);
        res.status(400).send({
            message: 'Withdrawal Failed',
            error: error.message
        });
    }
}

const getAccount = async (req, res) => {
    const accountNumber = req.body.recipientAccount

    try {
        const receiverAccount = await AccountModel.findOne({ accountNumber })
        if (!receiverAccount) {
            res.status(404).send({
                message: 'Account Not Found'
            })
            return;
        }

        res.status(200).send({
            message: "User's Account",
            data: receiverAccount.accountName

        })
    } catch (error) {
        console.log(error);
        res.status(404).send({
            message: 'User Account cannot be fetched at the Moment'
        })

    }
}

const getUserAccount = async (req, res) => {
    const { id, role } = req.user
    const _id = id

    try {
        let user = await AccountModel.findById({_id})


        res.status(200).send({
            message:" User Fetched Successfully",
            data: {user, role }
        })
    } catch (error) {
        console.log(error);
        res.status(404).send({
            message:"Cannot get User at this time"
        })
        
    }
}

const getAllAccount = async (req, res) => {
    const { role } = req.user

    try {
        if (role !== "admin") {
            res.status(403).send({
                message: "Forbidden request from User"
            })
            return
        }

        const allAccount = await AccountModel.find()


        res.status(200).send({
            message: "All User's Account fetched",
            data: allAccount
        })
    } catch (error) {
        console.log(error);
        res.status(400).send({
            message: "Users Account Cannot be Fetched"
        })

    }

}


module.exports = {
    transfer,
    getAccount,
    getAllAccount,
    getUserAccount,
    withdrawal
}

