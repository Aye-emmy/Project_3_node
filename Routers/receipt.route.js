const express = require('express')
const { verifyUser } = require('../Controllers/user.controller')
const { getReceipt, getAllReceipt, getSingleReceipt } = require('../Controllers/receipt.controller')

const router = express.Router()

router.get('/getReceipt', verifyUser, getReceipt)
router.get('/getAllReceipt', verifyUser, getAllReceipt)
router.get('/getSingleReceipt/:id', verifyUser, getSingleReceipt)


module.exports = router