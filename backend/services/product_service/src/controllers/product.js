const productService = require("../services/product");

const {
  createProductSchema,
  updateProductSchema,
} = require("../validators/product");

const createProduct = async (req, res, next) => {
  try {
    const { error, value } = createProductSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    console.log("ssss", req.user)

    const product = await productService.createProduct({
      data: value,
      userId: req.user.id,
    });

    console.log("tessssss", product)

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
};

const getProduct = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);

    return res.json({
      success: true,

      data: {
        product,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const result = await productService.getProducts(req.query);

    return res.json({
      success: true,

      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { error, value } = updateProductSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const product = await productService.updateProduct({
      productId: req.params.id,

      data: value,

      userId: req.user.id,
    });

    return res.json({
      success: true,

      message: "Product updated successfully",

      data: {
        product,
      },
    });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    await productService.deleteProduct({
      productId: req.params.id,

      userId: req.user.id,
    });

    return res.json({
      success: true,

      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  getProduct,
  getProducts,
  updateProduct,
  deleteProduct,
};
