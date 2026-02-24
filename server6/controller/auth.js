const bcrypt = require("bcrypt");
const User = require("../models/user");

async function handleUserLogin(req, res){

    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });

    if(!user){
        return res.send("User not found");
    }

    // Compare password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
        return res.send("Invalid password");
    }

    // 🔥 CREATE SESSION (THE LINE THAT MAKES LOGIN REAL)
    req.session.userId = user._id;

    res.redirect("/create-url");
}

module.exports = {
    handleUserLogin
};
