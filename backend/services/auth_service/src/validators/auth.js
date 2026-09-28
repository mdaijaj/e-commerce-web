const Joi = require("joi");

const registerSchema = Joi.object({
    firstName: Joi.string()
        .min(2)
        .max(100)
        .required(),

    lastName: Joi.string()
        .max(100)
        .allow(""),

    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .min(8)
        .max(100)
        .required()
});

const loginSchema = Joi.object({
    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .required()
});

module.exports = {
    registerSchema,
    loginSchema
};