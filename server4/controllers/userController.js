const User = require("../models/User");
//routes

//create
const createUser =  async (req, res) => {
    try{
        const user = await User.create(req.body);
        res.status(201).json(user);

    }catch(err){
        res.status(400).json({error:err.message});

    }
};

//read all

const getUsers =  async (req, res) => {
    const users = await User.find();
    res.json(users);
};

//read one
 const getUserById =  async (req, res) =>{
    const user = await User.findById(req.params.id);
    if(!user) {
        return res.status(404).json({msg : "user not found"});

    }
    res.json(user);
};

//update

const updateUser =  async (req, res) =>{
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new : true}
    );
    res.json(user);
};

// DELETE 

const deleteUser =  async (req, res) =>{
   const user =  await User.findByIdAndDelete(req.params.id);
   if(!user){
    return res.status(404).json({msg:"user not found"});
    
   }
    res.json(`${user.name} is deleted`);

};
// exports all the functions

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};