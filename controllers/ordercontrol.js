/*const Order = require("../Model/ordermodel");

// Get all orders
const getAllOrders = async (req, res, next) => {
    try {
        const orders = await Order.find();
        if (!orders || orders.length === 0) {
            return res.status(404).json({ message: "No orders found" });
        }
        return res.status(200).json({ orders });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error retrieving orders" });
    }
};

// Add a new order
// Add a new order
// Add a new order
const addOrder = async (req, res, next) => {
    console.log("Body:", req.body);
    console.log("File:", req.file);

    const { customerName, orderAmount, billAmount } = req.body;
    const billPicture = req.file ? req.file.path : req.body.billPicture || null; // Cloudinary url or manual link

    try {
        const validOrderAmount = Number(orderAmount) || 0;
        const validBillAmount = Number(billAmount) || 0;

        const order = new Order({
            customerName,
            orderAmount: validOrderAmount,
            billAmount: validBillAmount,
            outstandingAmount: validOrderAmount - validBillAmount,
            billPicture: billPicture || "",
        });

        await order.save();
        return res.status(200).json({ order });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Unable to add order" });
    }
};



// Update an order with bill details
const updateOrder = async (req, res, next) => {
    const id = req.params.id;
    const { billAmount } = req.body;
    const billPicture = req.file ? req.file.path : null;

    try {
        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        const validBillAmount = Number(billAmount) || 0;
        order.billAmount = validBillAmount;

        if (billPicture) {
            order.billPicture = billPicture; // Cloudinary URL
        }

        order.outstandingAmount = order.orderAmount - order.billAmount;
        await order.save();

        return res.status(200).json({ order });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Unable to update order" });
    }
};

// Delete an order
const deleteOrder = async (req, res, next) => {
    const id = req.params.id;

    try {
        const order = await Order.findByIdAndDelete(id);
        if (!order) {
            return res.status(404).json({ message: "Unable to delete order" });
        }
        return res.status(200).json({ message: "Order successfully deleted" });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error deleting order" });
    }
};

exports.getAllOrders = getAllOrders;
exports.addOrder = addOrder;
exports.updateOrder = updateOrder;
exports.deleteOrder = deleteOrder;*/

/*const Order = require("../Model/ordermodel");

// Get all orders
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find();
        if (!orders || orders.length === 0) {
            return res.status(404).json({ message: "No orders found" });
        }
        return res.status(200).json({ orders });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error retrieving orders" });
    }
};

// Get single order by ID
const getById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        return res.status(200).json({ order });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error retrieving order" });
    }
};

// Add a new order
const addOrder = async (req, res) => {
    console.log("Body:", req.body);
    console.log("File:", req.file);

    const { customerName, orderAmount, billAmount } = req.body;
    const billPicture = req.file ? req.file.path : null; // Cloudinary URL

    try {
        const validOrderAmount = Number(orderAmount) || 0;
        const validBillAmount = Number(billAmount) || 0;

        const order = new Order({
            customerName,
            orderAmount: validOrderAmount,
            billAmount: validBillAmount,
            outstandingAmount: validOrderAmount - validBillAmount,
            billPicture: billPicture || "",
        });

        await order.save();
        return res.status(200).json({ order });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Unable to add order" });
    }
};

// Update an order
const updateOrder = async (req, res) => {
    const id = req.params.id;
    const { billAmount } = req.body;
    const billPicture = req.file ? req.file.path : null;

    try {
        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        const validBillAmount = Number(billAmount) || 0;
        order.billAmount = validBillAmount;

        if (billPicture) {
            order.billPicture = billPicture; // Cloudinary URL
        }

        order.outstandingAmount = order.orderAmount - order.billAmount;
        await order.save();

        return res.status(200).json({ order });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Unable to update order" });
    }
};

// Delete an order
const deleteOrder = async (req, res) => {
    const id = req.params.id;

    try {
        const order = await Order.findByIdAndDelete(id);
        if (!order) {
            return res.status(404).json({ message: "Unable to delete order" });
        }
        return res.status(200).json({ message: "Order successfully deleted" });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error deleting order" });
    }
};

exports.getAllOrders = getAllOrders;
exports.getById = getById;
exports.addOrder = addOrder;
exports.updateOrder = updateOrder;
exports.deleteOrder = deleteOrder;*/

const Order = require("../Model/ordermodel");

// Get all orders
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find();
        if (!orders || orders.length === 0) {
            return res.status(404).json({ message: "No orders found" });
        }
        return res.status(200).json({ orders });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error retrieving orders" });
    }
};

// Get single order by ID
const getById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });
        return res.status(200).json({ order });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error retrieving order" });
    }
};

// Add a new order
const addOrder = async (req, res) => {
     console.log("Body:", req.body);
     console.log("File:", req.file);
    try {
        const { customerName, orderAmount, billAmount } = req.body;
        const billPicture = req.file ? req.file.path : null;

        const validOrderAmount = Number(orderAmount) || 0;
        const validBillAmount = Number(billAmount) || 0;

        const order = new Order({
            customerName,
            orderAmount: validOrderAmount,
            billAmount: validBillAmount,
            outstandingAmount: validOrderAmount - validBillAmount,
            billPicture: billPicture || "",
        });

        await order.save();
        return res.status(200).json({ order });
    } catch (err) {
  console.error("Error in addOrder:", err);
  return res.status(500).json({ message: "Unable to add order", error: err });
}

};

// Update an order
const updateOrder = async (req, res) => {
    try {
        const id = req.params.id;
        const { billAmount } = req.body;
        const billPicture = req.file ? req.file.path : null;

        const order = await Order.findById(id);
        if (!order) return res.status(404).json({ message: "Order not found" });

        order.billAmount = Number(billAmount) || order.billAmount;
        if (billPicture) order.billPicture = billPicture;
        order.outstandingAmount = order.orderAmount - order.billAmount;

        await order.save();
        return res.status(200).json({ order });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Unable to update order" });
    }
};

// Delete an order
const deleteOrder = async (req, res) => {
    try {
        const id = req.params.id;
        const order = await Order.findByIdAndDelete(id);
        if (!order) return res.status(404).json({ message: "Unable to delete order" });
        return res.status(200).json({ message: "Order successfully deleted" });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Error deleting order" });
    }
};

module.exports = { getAllOrders, getById, addOrder, updateOrder, deleteOrder };


