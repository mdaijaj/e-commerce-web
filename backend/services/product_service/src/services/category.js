const Category = require("../models/category");
const slugify = require("slugify");

// Create Category
const createCategory = async (data) => {
  const { name, description, image, parentId, isActive } = data;

  // Generate slug
  const slug = slugify(name, {
    lower: true,
    strict: true
  });

  // Check duplicate category
  const existingCategory = await Category.findOne({
    $or: [
      { name },
      { slug }
    ]
  });

  if (existingCategory) {
    const error = new Error("Category already exists");
    error.statusCode = 409;
    throw error;
  }

  // Create category
  const category = await Category.create({
    name,
    slug,
    description,
    image,
    parentId: parentId || null,
    isActive: isActive ?? true
  });

  return category;
};

// Get All Categories
const getCategories = async () => {
  const categories = await Category.find({
    isActive: true
  })
    .populate("parentId", "name slug")
    .sort({ createdAt: -1 })
    .lean();

  return categories;
};

// Get Category By ID
const getCategoryById = async (id) => {
  const category = await Category.findOne({
    _id: id,
    isActive: true
  })
    .populate("parentId", "name slug")
    .lean();

  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = 404;
    throw error;
  }

  return category;
};

// Update Category
const updateCategory = async (id, data) => {
  const category = await Category.findById(id);

  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = 404;
    throw error;
  }

  // Update name + slug
  if (data.name && data.name !== category.name) {
    const slug = slugify(data.name, {
      lower: true,
      strict: true
    });

    const existingCategory = await Category.findOne({
      slug,
      _id: { $ne: id }
    });

    if (existingCategory) {
      const error = new Error("Category slug already exists");
      error.statusCode = 409;
      throw error;
    }

    category.name = data.name;
    category.slug = slug;
  }

  // Update other fields
  if (data.description !== undefined) {
    category.description = data.description;
  }

  if (data.image !== undefined) {
    category.image = data.image;
  }

  if (data.parentId !== undefined) {
    category.parentId = data.parentId || null;
  }

  if (data.isActive !== undefined) {
    category.isActive = data.isActive;
  }

  await category.save();

  return category;
};

// Delete Category - Soft Delete
const deleteCategory = async (id) => {
  const category = await Category.findById(id);

  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = 404;
    throw error;
  }

  category.isActive = false;

  await category.save();

  return category;
};

module.exports = {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
};