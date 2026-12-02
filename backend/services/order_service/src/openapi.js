module.exports = {
  openapi: "3.0.3",
  info: {
    title: "Order Service API",
    version: "1.0.0",
    description: "Create and manage customer orders.",
  },
  servers: [{ url: "http://localhost:4003" }],
  tags: [{ name: "Health" }, { name: "Orders" }],
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Check service health",
        responses: {
          200: {
            description: "Service is healthy",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    service: { type: "string", example: "order-service" },
                    status: { type: "string", example: "UP" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/v1/orders": {
      post: {
        tags: ["Orders"],
        summary: "Create an order",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateOrderRequest" },
            },
          },
        },
        responses: {
          201: {
            description: "Order created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/OrderResponse" },
              },
            },
          },
          400: { $ref: "#/components/responses/BadRequest" },
        },
      },
      get: {
        tags: ["Orders"],
        summary: "List orders",
        responses: {
          200: {
            description: "Orders returned",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean" },
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Order" },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/v1/orders/{id}": {
      parameters: [{ $ref: "#/components/parameters/OrderId" }],
      get: {
        tags: ["Orders"],
        summary: "Get an order",
        responses: {
          200: {
            description: "Order returned",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/OrderResponse" },
              },
            },
          },
          404: { $ref: "#/components/responses/NotFound" },
        },
      },
      delete: {
        tags: ["Orders"],
        summary: "Delete an order",
        responses: {
          200: {
            description: "Order deleted",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/MessageResponse" },
              },
            },
          },
          404: { $ref: "#/components/responses/NotFound" },
        },
      },
    },
    "/api/v1/orders/{id}/status": {
      parameters: [{ $ref: "#/components/parameters/OrderId" }],
      patch: {
        tags: ["Orders"],
        summary: "Update order status",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["status"],
                properties: {
                  status: { $ref: "#/components/schemas/OrderStatus" },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Order status updated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/OrderResponse" },
              },
            },
          },
          404: { $ref: "#/components/responses/NotFound" },
        },
      },
    },
  },
  components: {
    parameters: {
      OrderId: {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "string", format: "uuid" },
      },
    },
    schemas: {
      OrderStatus: {
        type: "string",
        enum: ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"],
      },
      CreateOrderRequest: {
        type: "object",
        required: ["userId", "items", "shippingAddress"],
        properties: {
          userId: { type: "string", format: "uuid" },
          items: {
            type: "array",
            minItems: 1,
            items: { $ref: "#/components/schemas/OrderItemInput" },
          },
          shippingAddress: {
            type: "object",
            additionalProperties: true,
            example: {
              fullName: "Jane Doe",
              addressLine1: "123 Main Street",
              city: "Mumbai",
              postalCode: "400001",
              country: "IN",
            },
          },
          tax: { type: "number", minimum: 0, default: 0 },
          shippingFee: { type: "number", minimum: 0, default: 0 },
          currency: { type: "string", default: "INR" },
        },
      },
      OrderItemInput: {
        type: "object",
        required: ["productId", "productName", "price", "quantity"],
        properties: {
          productId: { type: "string" },
          productName: { type: "string" },
          price: { type: "number", minimum: 0 },
          quantity: { type: "integer", minimum: 1 },
        },
      },
      OrderItem: {
        allOf: [
          { $ref: "#/components/schemas/OrderItemInput" },
          {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              orderId: { type: "string", format: "uuid" },
              total: { type: "number" },
            },
          },
        ],
      },
      Order: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          orderNumber: { type: "string" },
          userId: { type: "string", format: "uuid" },
          status: { $ref: "#/components/schemas/OrderStatus" },
          subtotal: { type: "number" },
          tax: { type: "number" },
          shippingFee: { type: "number" },
          totalAmount: { type: "number" },
          currency: { type: "string" },
          shippingAddress: { type: "object", additionalProperties: true },
          items: {
            type: "array",
            items: { $ref: "#/components/schemas/OrderItem" },
          },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      OrderResponse: {
        type: "object",
        properties: {
          success: { type: "boolean" },
          message: { type: "string" },
          data: { $ref: "#/components/schemas/Order" },
        },
      },
      MessageResponse: {
        type: "object",
        properties: {
          success: { type: "boolean" },
          message: { type: "string" },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: false },
          message: { type: "string" },
        },
      },
    },
    responses: {
      BadRequest: {
        description: "Invalid request",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ErrorResponse" },
          },
        },
      },
      NotFound: {
        description: "Order not found",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ErrorResponse" },
          },
        },
      },
    },
  },
};
