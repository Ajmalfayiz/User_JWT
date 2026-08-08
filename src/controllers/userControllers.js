const UserModel = require('../model/userModel')
var jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt');
const saltround = parseInt(process.env.SALT_ROUND)
const jwt_secret = process.env.JWT_SECRET
const registerController = (req, res) => {

    const { name, email, password } = req.body
    bcrypt.hash(password, saltround, async (err, hash) => {
        if (hash) {
            try {
                await UserModel.create({ name, email, password: hash });
                res.json({ mesage: 'success' })
            } catch (err) {
                res.status(400).json({ message: "User already exists" })
            }
        } else {
            res.status(400).json({ message: "Bad request. Try again" })
        }
    });

}



const loginController = async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await UserModel.findOne({ email })
        bcrypt.compare(password, user.password, (err, result) => {
            if (result) {
                // console.log("password id correct")
                // if (user.password === password) {
            console.log(jwt_secret);
            const token = jwt.sign({ email }, jwt_secret)
            return res.json({ message: "Success", token })
            } else {
                console.log("Wrong password")
                 res.status(401).json({ message: "Invlid credentials" })
            }
        });
        
    } catch (err) {
        res.status(401).json({ message: "Invlid credentials" })
    }
}


module.exports = {
    registerController,
    loginController


}