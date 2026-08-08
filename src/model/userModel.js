

const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: { type: String }
})

const userModel = mongoose.model('employee', userSchema) //user:collection name

module.exports=userModel