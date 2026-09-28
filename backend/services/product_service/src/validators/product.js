const Joi = require("joi");

const createProductSchema =
  Joi.object({

    name:
      Joi.string()
        .min(2)
        .max(300)
        .required(),

    description:
      Joi.string()
        .min(10)
        .required(),

    shortDescription:
      Joi.string()
        .max(500)
        .allow("", null),

    brand:
      Joi.string()
        .max(100)
        .allow("", null),

    categoryId:
      Joi.string()
        .required(),

    tags:
      Joi.array()
        .items(
          Joi.string()
        )
        .default([]),

    images:
      Joi.array()
        .items(
          Joi.string().uri()
        )
        .default([]),

    price:
      Joi.number()
        .min(0)
        .required(),

    compareAtPrice:
      Joi.number()
        .min(0)
        .allow(null),

    currency:
      Joi.string()
        .length(3)
        .default("INR"),

    specifications:
      Joi.object()
        .default({}),

    status:
      Joi.string()
        .valid(
          "DRAFT",
          "ACTIVE",
          "INACTIVE"
        )
        .default("DRAFT"),

    isFeatured:
      Joi.boolean()
        .default(false)
  });

const updateProductSchema =
  Joi.object({

    name:
      Joi.string()
        .min(2)
        .max(300),

    description:
      Joi.string()
        .min(10),

    shortDescription:
      Joi.string()
        .max(500)
        .allow("", null),

    brand:
      Joi.string()
        .max(100)
        .allow("", null),

    categoryId:
      Joi.string(),

    tags:
      Joi.array()
        .items(
          Joi.string()
        ),

    images:
      Joi.array()
        .items(
          Joi.string().uri()
        ),

    price:
      Joi.number()
        .min(0),

    compareAtPrice:
      Joi.number()
        .min(0)
        .allow(null),

    currency:
      Joi.string()
        .length(3),

    specifications:
      Joi.object(),

    status:
      Joi.string()
        .valid(
          "DRAFT",
          "ACTIVE",
          "INACTIVE",
          "ARCHIVED"
        ),

    isFeatured:
      Joi.boolean()
  }).min(1);

module.exports = {
  createProductSchema,
  updateProductSchema
};