const mongoose =require("mongoose");

const categorySchema =new mongoose.Schema({
      name: {
        type: String,
        required: true,
        unique: true,
        trim: true
      },

      slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        index: true
      },

      description: {
        type: String,
        default: ""
      },

      image: {
        type: String
      },

      isActive: {
        type: Boolean,
        default: true,
        index: true
      }
    },

    {
      timestamps: true
    }
  );

const Category =mongoose.model(
    "Category",
    categorySchema
  );

module.exports = Category;