const authService = require("../services/auth");
const {
  registerSchema,
  loginSchema
} = require("../validators/auth");

const register = async (req, res, next) => {
  try {
    const { error,value } = registerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });
    }
    const user = await authService.register({
        ...value,
        userAgent:
          req.headers["user-agent"],
        ipAddress:
          req.ip
      });
    return res.status(201).json({
      success: true,
      message:
        "User registered successfully",
      data: {
        user
      }
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const {
      error,
      value
    } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });
    }
    const result =
      await authService.login({
        ...value,
        userAgent:
          req.headers["user-agent"],
        ipAddress:
          req.ip
      });
    res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.json({
      success: true,
      message: "Login successful",
      data: {
        user: result.user,
        accessToken:result.accessToken
      }
    });
  } catch (error) {
    next(error);
  }
};

const me = async (req, res, next) => {
  try {
    const user = await authService.getUserById( req.user.id);
    return res.json({
      success: true,
      data: {
        user
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  me
};