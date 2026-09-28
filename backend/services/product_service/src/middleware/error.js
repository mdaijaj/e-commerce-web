const errorMiddleware = (error, req, res, next) => {
  console.error(error);

  const status = error.statusCode || 500;

  return res.status(status).json({
    success: false,

    message: error.isOperational ? error.message : "Internal server error",
  });
};

module.exports = errorMiddleware;
