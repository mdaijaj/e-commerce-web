const prisma = require("../config/db");

exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity, userId } = req.body;
    if (!userId) {
      return res.status(400).json({ success: false, message: "UserId is required" });
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { stock: true },
    });
    
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ success: false, message: "Insufficient stock" });
    }

    const cartItem = await prisma.$transaction([
      prisma.cart.upsert({
        where: { userId_productId: { userId, productId } },
        update: { quantity: { increment: quantity } },
        create: { userId, productId, quantity },
      }),

      prisma.product.update({
        where: { id: productId },
        data: { stock: { decrement: quantity } }, // Reduce stock
      }),
    ]);

    return res.json({ success: true, message: "Product added to cart", cartItem });
  } catch (error) {
    console.error("Error in addToCart:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};


exports.syncLocalCartToDB = async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: "User not authenticated" });
  }

  const userId = req.user.id;
  const { cartItems } = req.body;

  let cart = await prisma.cart.findUnique({ where: { userId } });
  if (!cart) {
    cart = await prisma.cart.create({ data: { userId } });
  }

  for (const item of cartItems) {
    await prisma.cartItem.upsert({
      where: { cartId_productId: { cartId: cart.id, productId: item.productId } },
      update: { quantity: { increment: item.quantity } },
      create: { cartId: cart.id, productId: item.productId, quantity: item.quantity },
    });
  }
  res.json({ success: true, message: "Cart synced successfully" });
};



exports.getCart = async (req, res) => {
  try {
    const userId = req.params.userId;

    const cartItems = await prisma.cart.findMany({
      where: { userId },
    });

    // Fetch product details separately using Promise.all()
    const cartWithProducts = await Promise.all(
      cartItems.map(async (cartItem) => {
        const product = await prisma.product.findUnique({
          where: { id: cartItem.productId },
          select: {
            name: true,
            price: true,
            stock: true,
            images: true,
            categoryId: true
          },
        });
        return {
          ...cartItem,
          product, // Attach product details
        };
      })
    );
    res.json({ items: cartWithProducts });
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ error: "Failed to fetch cart items" });
  }
};



