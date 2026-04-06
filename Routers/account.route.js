const express = require("express")
const { verifyUser } = require("../Controllers/user.controller")
const { getAccount, getAllAccount, transfer, getUserAccount, withdrawal } = require("../Controllers/account.controller")

const router = express.Router()

router.post('/transfer', verifyUser, transfer)
router.post('/withdrawal', verifyUser, withdrawal)
router.post('/getAccount', verifyUser, getAccount)
router.get('/getUserAccount', verifyUser, getUserAccount)
router.get('/getAllAccount', verifyUser, getAllAccount)

module.exports = router