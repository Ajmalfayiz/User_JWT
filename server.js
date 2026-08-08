// using CommonJS (require) for DNS Setup
const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const express = require('express')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
dotenv.config()
const userRouter=require('./src/routes/userRouter')
const app = express()


const port = process.env.PORT

mongoose.connect(process.env.MONGODB_URL)
    .then(res => {
        console.log('DB Connected Successfully');
    })
    .catch(err => {
        console.log(err);
    })

    app.use(express.json())

app.get('/', (req, res) => {
    res.send(`<h1>Welcome Home</h1>`)
})

app.use('/api/employee',userRouter)

app.listen(port, () => {
    console.log(`Server Running on http://localhost:${port}`);

})