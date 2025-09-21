const express = require("express");
const userRoute = express.Router();
const UserController = require("../controllers/usercontrol");

userRoute.get("/", UserController.getAllUsers);
userRoute.post("/", UserController.addUser);
userRoute.get("/:id", UserController.getById);
userRoute.put("/:id", UserController.updateUser);
userRoute.delete("/:id", UserController.deleteUser);


//export
module.exports = userRoute;
