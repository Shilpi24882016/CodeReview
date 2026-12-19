const user = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const registerUser = async (req, res) => {
    try{
        const{ name, email, password }= req.body;
        const existingUser = await user.findOne({ email });
        if(existingUser){
            return res.status(409).json({
                message: "email alredy registerd"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new user({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        
res.status(201).json({
    message: "user registerd successfullt",
    user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        
    }
});
 } catch (error) {
    res.status(509).json({
        message: "registration failed",
        error: error.message

    });
 }
}

module.exports = { registerUser }; 
