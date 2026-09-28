const { prisma } = require("../config/db");

const generateOrderNumber = () => {
  const timestamp = Date.now();

  const random = Math.floor(
    1000 + Math.random() * 9000
  );

  return `ORD-${timestamp}-${random}`;
};


const createOrder = async (data) => {

  const {
    userId,
    items,
    shippingAddress,
    tax = 0,
    shippingFee = 0,
    currency = "INR"
  } = data;


  // Calculate subtotal
  const subtotal = items.reduce(
    (total, item) => {
      return total + item.price * item.quantity;
    },
    0
  );


  // Calculate total
  const totalAmount =
    subtotal +
    tax +
    shippingFee;


  // Create order
  const order = await prisma.order.create({

    data: {

      orderNumber: generateOrderNumber(),

      userId,

      subtotal,

      tax,

      shippingFee,

      totalAmount,

      currency,

      shippingAddress,

      items: {

        create: items.map((item) => ({

          productId: item.productId,

          productName: item.productName,

          price: item.price,

          quantity: item.quantity,

          total:
            item.price *
            item.quantity
        }))
      }
    },

    include: {
      items: true
    }
  });


  return order;
};


const getOrders = async () => {

  return await prisma.order.findMany({

    include: {
      items: true
    },

    orderBy: {
      createdAt: "desc"
    }
  });
};


const getOrderById = async (id) => {

  const order = await prisma.order.findUnique({

    where: {
      id
    },

    include: {
      items: true
    }
  });


  if (!order) {

    const error = new Error("Order not found");

    error.statusCode = 404;

    throw error;
  }


  return order;
};


const updateOrderStatus = async (
  id,
  status
) => {

  const order = await prisma.order.update({

    where: {
      id
    },

    data: {
      status
    },

    include: {
      items: true
    }
  });


  return order;
};


const deleteOrder = async (id) => {

  const order = await prisma.order.delete({

    where: {
      id
    }
  });


  return order;
};


module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder
};