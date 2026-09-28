const mongoose =
  require("mongoose");

const variantSchema =
  new mongoose.Schema(
    {
      sku: {
        type: String,
        uppercase: true,
        trim: true
      },

      name: {
        type: String,
        required: true,
        trim: true
      },

      price: {
        type: Number,
        required: true,
        min: 0
      },

      compareAtPrice: {
        type: Number,
        min: 0
      },

      currency: {
        type: String,
        default: "INR",
        uppercase: true
      },

      attributes: {
        type: Map,
        of: String,
        default: {}
      },

      images: [
        {
          type: String
        }
      ],

      isActive: {
        type: Boolean,
        default: true
      }
    },
    {
      _id: true
    }
  );

const productSchema =
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 300
      },

      description: {
        type: String,
        required: true
      },

      shortDescription: {
        type: String,
        maxlength: 500
      },

      brand: {
        type: String,
        trim: true,
        index: true
      },

      categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
        index: true
      },

      tags: [
        {
          type: String,
          lowercase: true,
          trim: true,
          index: true
        }
      ],

      images: [
        {
          type: String
        }
      ],

      price: {
        type: Number,
        required: true,
        min: 0
      },

      compareAtPrice: {
        type: Number,
        min: 0
      },

      currency: {
        type: String,
        default: "INR",
        uppercase: true
      },

      variants: [
        variantSchema
      ],

      specifications: {
        type: Map,
        of: String,
        default: {}
      },

      status: {
        type: String,

        enum: [
          "DRAFT",
          "ACTIVE",
          "INACTIVE",
          "ARCHIVED"
        ],

        default: "DRAFT",

        index: true
      },

      isFeatured: {
        type: Boolean,
        default: false,
        index: true
      },

      averageRating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
      },

      reviewCount: {
        type: Number,
        default: 0,
        min: 0
      },

      createdBy: {
        type: String,
        required: true,
        index: true
      },

      updatedBy: {
        type: String
      },

      deletedAt: {
        type: Date,
        default: null,
        index: true
      }
    },

    {
      timestamps: true
    }
  );

productSchema.index({
  name: "text",
  description: "text",
  brand: "text",
  tags: "text"
});

productSchema.index({
  categoryId: 1,
  status: 1,
  createdAt: -1
});

productSchema.index({
  status: 1,
  isFeatured: 1
});

const Product =
  mongoose.model(
    "Product",
    productSchema
  );

module.exports =Product;