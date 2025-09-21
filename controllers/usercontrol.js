const User = require("../Model/usermodel");

// Get all users
const getAllUsers = async (req, res, next) => {
    let users;
    try {
        users = await User.find();
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error retrieving users" });
    }

    if (!users || users.length === 0) {
        return res.status(404).json({ message: "No users found" });
    }

    return res.status(200).json({ users });
};

// Add a new user
const addUsers = async (req, res, next) => {
    const { name, gmail, age, address } = req.body;

    let user;
    try {
        user = new User({ name, gmail, age, address });
        await user.save();
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Unable to add user" });
    }

    return res.status(200).json({ user });
};

//get by id
const getById = async (req,res,next) => {

    const id = req.params.id;
    let user;

    try{
        user = await User.findById(id)
    }catch (err){
        console.log(err);
    }
  //unavailable users
    if (!user) {
        return res.status(404).json({ message: "No users available" });
    }

    return res.status(200).json({ user});

}

//update user details
const updateUser = async (req, res, next) => {
    
    const id = req.params.id;
    const { name, gmail, age, address } = req.body;

    let users;

    try{
        users = await User.findByIdAndUpdate(id,{name: name, gmail: gmail, age: age, address: address});
        users = await users.save();
    }catch(err){
        console.log(err);
    }
      
     if (!users) {
        return res.status(404).json({ message: "Unable to update user details" });
    }

    return res.status(200).json({ users});



};

//delete user
const deleteUser = async (req, res, next) => {
     const id = req.params.id;

     let user;

     try{
        user= await User.findByIdAndDelete(id)
     }catch (err){
        console.log(err);
     }

     if (!user) {
        return res.status(404).json({ message: "Unable to delete" });
    }

    return res.status(200).json({ user});
};




exports.getAllUsers = getAllUsers;
exports.addUser = addUsers;
exports.getById = getById;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;