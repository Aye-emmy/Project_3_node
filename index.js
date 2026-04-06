const express = require('express')
const app = express()
const cors = require('cors')
app.use(express.urlencoded({extend:true}))
app.use(express.json())
app.use(cors())
const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

const UserRouter = require('./Routers/user.route.js')
const AccountRouter = require('./Routers/account.route.js')
const ReceiptRouter = require('./Routers/receipt.route.js')
app.use('/api', UserRouter)
app.use('/api', AccountRouter)
app.use('/api', ReceiptRouter)

mongoose.connect(process.env.DATABASE_URI)
.then(()=>{
    console.log('Database connected Successfully');
    
})
.catch(()=>{
    console.log('Database failed to connect');
    
})



let PORT=process.env.PORT
app.listen(PORT, (err)=>{
    if (err) {
        console.log(err.message);
        
    } else {
        console.log(`Server Started Successfully at ${PORT} `);
        
    }
})