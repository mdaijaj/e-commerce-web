const prisma = require("../config/db");

exports.categoryDetails= async (req, res) => {
    try {
      const { id } = req.params;
      const category = await prisma.category.findUnique({
        where: { id: Number(id) },
        include: { products: true }, // Include related products
      });
  
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
  
      res.json(category);
    } catch (error) {
      res.status(500).json({ error: "Error fetching category" });
    }
}

exports.addCategory= async (req, res) => {
    try {
      const { name } = req.body;
      console.log("req.body", req.body)
      if (!name) {
        return res.status(400).json({ error: "Category name is required" });
      }
  
      const category = await prisma.category.create({
        data: { name },
      });
  
      res.status(201).json(category);
    } catch (error) {
      res.status(500).json({ error: "Error creating category" });
    }
}


exports.allCategories= async (req, res) => {
    try {
      const categories = await prisma.category.findMany();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Error fetching categories" });
    }
}

