//password xzYcrz2KQ34bwHJB

const express = require("express");
const mongoose = require("mongoose");
const userRoute = require("./Route/userRoute");
const orderRoute = require("./Route/orderRoute");


const app = express();
const cors = require("cors");

//Middleware
app.use(express.json());
app.use(cors());
app.use("/users",userRoute);
app.use("/orders", orderRoute);



/*mongoose.connect("mongodb+srv://admin:iW2ZIK1Ac4cJnOvk@cluster0.jfxzea5.mongodb.net/")
.then(()=> console.log("Connected to MongoDB"))
.then(() => {
    app.listen(5000);
})
.catch((err) => console.log((err)));*/
//mongodb+srv:admin:iW2ZIK1Ac4cJnOvk@cluster0.jfxzea5.mongodb.net/myDatabase?retryWrites=true&w=majority

mongoose.connect("mongodb+srv://admin:iW2ZIK1Ac4cJnOvk@cluster0.jfxzea5.mongodb.net/")

.then(()=> console.log("Connected to MongoDB"))
.then(() => {
    app.listen(5000, () => console.log("Server running on port 5000"));
})
.catch((err) => console.log(err));


