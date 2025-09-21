//const express = require("express");
//const orderRoute = express.Router();
//const OrderController = require("../controllers/ordercontrol");

//orderRoute.get("/", OrderController.getAllOrders);
//orderRoute.post("/", OrderController.addOrder);
//orderRoute.put("/:id", OrderController.upload.single('billPicture'), OrderController.updateOrder);
//orderRoute.delete("/:id", OrderController.deleteOrder);

//export
//module.exports = orderRoute;

/*const express = require("express");
const orderRoute = express.Router();
const OrderController = require("../controllers/ordercontrol");
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../cloudinaryConfig");

// Cloudinary storage setup (just for billPicture)
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "order_bills",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

const upload = multer({ storage: storage });

// Routes
orderRoute.get("/", OrderController.getAllOrders);
orderRoute.post("/", upload.single("billPicture"), OrderController.addOrder);
orderRoute.put("/:id", upload.single("billPicture"), OrderController.updateOrder);
orderRoute.delete("/:id", OrderController.deleteOrder);

module.exports = orderRoute;*/

/*const express = require("express");
const orderRoute = express.Router();
const OrderController = require("../controllers/ordercontrol");
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../cloudinaryConfig");

// Cloudinary storage setup
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "order_bills",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

const upload = multer({ storage: storage });

// Routes
orderRoute.get("/", OrderController.getAllOrders);
orderRoute.get("/:id", OrderController.getById);
orderRoute.post("/", upload.single("billPicture"), OrderController.addOrder);
orderRoute.put("/:id", upload.single("billPicture"), OrderController.updateOrder);
orderRoute.delete("/:id", OrderController.deleteOrder);

module.exports = orderRoute;*/

const express = require("express");
const orderRoute = express.Router();
const OrderController = require("../controllers/ordercontrol");
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../cloudinaryConfig");

// Cloudinary storage setup
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "order_bills",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

const upload = multer({ storage: storage });

// Routes
orderRoute.get("/", OrderController.getAllOrders);
orderRoute.get("/:id", OrderController.getById);
orderRoute.post("/", upload.single("billPicture"), OrderController.addOrder);
orderRoute.put("/:id", upload.single("billPicture"), OrderController.updateOrder);
orderRoute.delete("/:id", OrderController.deleteOrder);

module.exports = orderRoute;


