const mongoose = require("mongoose");
const Product = require("../models/product");
const Category = require("../models/category");
const AppError = require("../errors/AppError");
const createSlug = require("../utils/slug");
const { redisClient } = require("../config/redis");

const CACHE_TTL = 300;

const getProductCacheKey = (id) => `product:${id}`;

const clearProductCache = async (id) => {
  if (redisClient.isOpen) {
    await redisClient.del(getProductCacheKey(id));
  }
};

const createProduct = async ({ data, userId }) => {
  // Check category
  const category = await Category.findOne({
    _id: data.categoryId,
    isActive: true,
  });

  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = 404;
    throw error;
  }

  // Check duplicate product
  const existingProduct = await Product.findOne({ name: data.name });

  if (existingProduct) {
    const error = new Error("Product already exists");
    error.statusCode = 409;
    throw error;
  }

  // Create product
  const product = await Product.create({
    name: data.name,
    description: data.description,
    shortDescription: data.shortDescription,
    brand: data.brand,
    categoryId: data.categoryId,
    tags: data.tags || [],
    images: data.images || [],
    price: data.price,
    compareAtPrice: data.compareAtPrice,
    currency: data.currency || "INR",
    specifications: data.specifications || {},
    status: data.status || "DRAFT",
    isFeatured: data.isFeatured || false,
    createdBy: userId,
  });

  return product;
};

// Handles race conditions on slug (and SKU) uniqueness via retry loop
// instead of a findOne-then-create check, which is not atomic.
const createProductWithUniqueSlug = async (
  { data, baseSlug, userId },
  attempt = 0,
) => {
  const MAX_ATTEMPTS = 5;

  if (attempt >= MAX_ATTEMPTS) {
    throw new AppError(
      "Could not generate a unique slug, please try again",
      500,
    );
  }

  const slug =
    attempt === 0 ? baseSlug : `${baseSlug}-${Date.now()}-${attempt}`;

  try {
    const product = await Product.create({
      ...data,
      slug,
      createdBy: userId,
    });
    return product;
  } catch (err) {
    // Mongo duplicate key error
    if (err.code === 11000) {
      const dupField = Object.keys(err.keyPattern || {})[0];

      if (dupField === "slug") {
        // Slug collision — retry with a new suffix
        return createProductWithUniqueSlug(
          { data, baseSlug, userId },
          attempt + 1,
        );
      }

      if (dupField === "variants.sku") {
        throw new AppError("Duplicate SKU in variants", 409);
      }

      throw new AppError(`Duplicate value for field: ${dupField}`, 409);
    }

    // Mongoose validation error (e.g. bad enum, missing required field inside variants)
    if (err.name === "ValidationError") {
      const firstError =
        Object.values(err.errors)[0]?.message || "Validation failed";
      throw new AppError(firstError, 400);
    }

    throw err;
  }
};

const getProductById = async (id) => {
  const cacheKey = getProductCacheKey(id);

  if (redisClient.isOpen) {
    const cached = await redisClient.get(cacheKey);

    if (cached) {
      return JSON.parse(cached);
    }
  }

  const product = await Product.findOne({
    _id: id,
    deletedAt: null,
  })
    .populate("categoryId", "name slug")
    .lean();

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  if (redisClient.isOpen) {
    await redisClient.setEx(cacheKey, CACHE_TTL, JSON.stringify(product));
  }

  return product;
};

const getProducts = async ({
  page = 1,
  limit = 20,
  categoryId,
  status,
  brand,
  search,
  minPrice,
  maxPrice,
  sort = "newest",
}) => {
  page = Number(page);

  limit = Math.min(Number(limit), 100);

  const filter = {
    deletedAt: null,
  };

  if (categoryId) {
    filter.categoryId = categoryId;
  }

  if (status) {
    filter.status = status;
  } else {
    filter.status = "ACTIVE";
  }

  if (brand) {
    filter.brand = brand;
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};

    if (minPrice !== undefined) {
      filter.price.$gte = Number(minPrice);
    }

    if (maxPrice !== undefined) {
      filter.price.$lte = Number(maxPrice);
    }
  }

  if (search) {
    filter.$text = {
      $search: search,
    };
  }

  let sortOption = {
    createdAt: -1,
  };

  if (sort === "price_asc") {
    sortOption = {
      price: 1,
    };
  }

  if (sort === "price_desc") {
    sortOption = {
      price: -1,
    };
  }

  if (sort === "rating") {
    sortOption = {
      averageRating: -1,
    };
  }

  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate("categoryId", "name slug")
      .sort(sortOption)
      .skip(skip)
      .limit(limit)
      .lean(),

    Product.countDocuments(filter),
  ]);

  return {
    products,

    pagination: {
      page,
      limit,
      total,

      totalPages: Math.ceil(total / limit),

      hasNextPage: page < Math.ceil(total / limit),
    },
  };
};

const updateProduct = async ({ productId, data, userId }) => {
  const product = await Product.findOne({
    _id: productId,
    deletedAt: null,
  });

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  if (data.name) {
    let newSlug = createSlug(data.name);

    const existing = await Product.findOne({
      slug: newSlug,

      _id: {
        $ne: productId,
      },
    });

    if (existing) {
      newSlug = `${newSlug}-${Date.now()}`;
    }

    data.slug = newSlug;
  }

  data.updatedBy = userId;

  const updated = await Product.findByIdAndUpdate(productId, data, {
    new: true,
    runValidators: true,
  })
    .populate("categoryId", "name slug")
    .lean();

  await clearProductCache(productId);

  return updated;
};

const deleteProduct = async ({ productId, userId }) => {
  const product = await Product.findOne({
    _id: productId,
    deletedAt: null,
  });

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  await Product.findByIdAndUpdate(productId, {
    status: "ARCHIVED",

    deletedAt: new Date(),

    updatedBy: userId,
  });

  await clearProductCache(productId);

  return true;
};

module.exports = {
  createProduct,
  getProductById,
  getProducts,
  updateProduct,
  deleteProduct,
};
