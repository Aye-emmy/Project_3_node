const express= require('express')
const { createUser, login, deleteUser, updateUser, getAllUsers, verifyUser, getUser, updateUserByAdmin, deleteUserByAdmin } = require('../Controllers/user.controller')


const router = express.Router()

router.post('/signUp', createUser)
router.post('/login', login)
router.delete('/deleteUser', verifyUser, deleteUser)
router.delete('/deleteUserByAdmin/:id', verifyUser, deleteUserByAdmin)
router.patch('/updateUser', verifyUser, updateUser)
router.patch('/updateUserByAdmin/:id', verifyUser, updateUserByAdmin)
router.get("/getAllUsers", verifyUser, getAllUsers)
router.get("/getUser", verifyUser, getUser)


module.exports= router