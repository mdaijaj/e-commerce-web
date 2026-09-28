const prisma = require("../config/db");

exports.getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: {
        images: {
          select: {
            url: true, // Assuming 'url' stores the image link
          },
        },
      },
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Error fetching products" });
  }
};


exports.getProductById = async (req, res) => {
  const product = await prisma.product.findUnique({ where: { id: req.params.id } });
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
};


exports.addProduct = async (req, res) => {
  try {
    const { name, price, stock, categoryId, images, description } = req.body;

    if (!name || !price || !stock || !categoryId) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        stock: parseInt(stock),
        description,
        categoryId,
        images: {
          create: images.map((url) => ({ url })),
        },
      },
      include: { images: true },
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


exports.addMultipleProducts = async (req, res) => {
  try {
    const products = req.body;

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ error: "Invalid input. Provide an array of products." });
    }

    for (const product of products) {
      if (!product.name || !product.price || !product.stock || !product.categoryId) {
        return res.status(400).json({ error: "All fields are required for each product." });
      }
    }

    const createdProducts = await prisma.$transaction(
      products.map((product) =>
        prisma.product.create({
          data: {
            name: product.name,
            price: parseFloat(product.price),
            stock: parseInt(product.stock),
            description: product.description,
            categoryId: product.categoryId,
            images: {
              create: product.images.map((url) => ({ url })),
            },
          },
          include: { images: true },
        })
      )
    );

    res.status(201).json({ message: "Products added successfully", products: createdProducts });
  } catch (error) {
    console.error("Error adding multiple products:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

