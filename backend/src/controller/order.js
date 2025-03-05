const prisma = require("../config/db");

exports.checkout = async (req, res) => {
  try {
    const { userId } = req.body;
    const cart = await prisma.cart.findMany({
      where: { userId },
    });

    if (!cart.length) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    const order = await prisma.order.create({
      data: {
        userId,
        status: "pending", 
        items: {
          create: cart.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true, // Fetch product details along with order items
          },
        },
      },
    });

    await prisma.cart.deleteMany({ where: { userId } });
    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};



exports.getOrders = async (req, res) => {
  const userId = req.params.userId;
  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: { include: { product: true } } },
  });
  res.json(orders);
};
