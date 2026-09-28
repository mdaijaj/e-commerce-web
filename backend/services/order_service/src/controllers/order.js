const orderService =
  require("../services/order");


const createOrder = async (req, res, next) => {

  try {

    const order =
      await orderService.createOrder(req.body);

    return res.status(201).json({

      success: true,

      message: "Order created successfully",

      data: order
    });

  } catch (error) {

    next(error);
  }
};


const getOrders = async (req, res, next) => {

  try {

    const orders =
      await orderService.getOrders();

    return res.status(200).json({

      success: true,

      data: orders
    });

  } catch (error) {

    next(error);
  }
};


const getOrderById = async (req, res, next) => {

  try {

    const order =
      await orderService.getOrderById(
        req.params.id
      );

    return res.status(200).json({

      success: true,

      data: order
    });

  } catch (error) {

    next(error);
  }
};


const updateOrderStatus = async (
  req,
  res,
  next
) => {

  try {

    const order =
      await orderService.updateOrderStatus(
        req.params.id,
        req.body.status
      );

    return res.status(200).json({

      success: true,

      message: "Order status updated",

      data: order
    });

  } catch (error) {

    next(error);
  }
};


const deleteOrder = async (
  req,
  res,
  next
) => {

  try {

    await orderService.deleteOrder(
      req.params.id
    );

    return res.status(200).json({

      success: true,

      message: "Order deleted successfully"
    });

  } catch (error) {

    next(error);
  }
};


module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder
};