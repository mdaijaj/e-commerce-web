module.exports = {
  openapi: "3.0.3",
  info: {
    title: "Product Service API",
    version: "1.0.0",
    description: "Browse and manage products and categories.",
  },
  servers: [{ url: "http://localhost:4002" }],
  tags: [{ name: "Health" }, { name: "Products" }, { name: "Categories" }],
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
                    service: { type: "string", example: "product-service" },
                    status: { type: "string", example: "UP" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/v1/products": {
      get: {
        tags: ["Products"],
        summary: "List and filter products",
        parameters: [
          {
            name: "page",
            in: "query",
            schema: { type: "integer", minimum: 1, default: 1 },
          },
          {
            name: "limit",
            in: "query",
            schema: { type: "integer", minimum: 1, maximum: 100, default: 20 },
          },
          { name: "categoryId", in: "query", schema: { type: "string" } },
          {
            name: "status",
            in: "query",
            schema: {
              type: "string",
              enum: ["DRAFT", "ACTIVE", "INACTIVE", "ARCHIVED"],
            },
          },
          { name: "brand", in: "query", schema: { type: "string" } },
          { name: "search", in: "query", schema: { type: "string" } },
          { name: "minPrice", in: "query", schema: { type: "number", minimum: 0 } },
          { name: "maxPrice", in: "query", schema: { type: "number", minimum: 0 } },
          {
            name: "sort",
            in: "query",
            schema: {
              type: "string",
              enum: ["newest", "price_asc", "price_desc", "rating"],
              default: "newest",
            },
          },
        ],
        responses: {
          200: {
            description: "Products and pagination details",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProductListResponse" },
              },
            },
          },
        },
      },
      post: {
        tags: ["Products"],
        summary: "Create a product",
        security: [{ bearerAuth: [] }],
        description: "Requires an ADMIN or MANAGER role.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateProductRequest" },
            },
          },
        },
        responses: {
          201: {
            description: "Product created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProductMutationResponse" },
              },
            },
          },
          400: { $ref: "#/components/responses/BadRequest" },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
        },
      },
    },
    "/api/v1/products/{id}": {
      parameters: [{ $ref: "#/components/parameters/ResourceId" }],
      get: {
        tags: ["Products"],
        summary: "Get a product",
        responses: {
          200: {
            description: "Product returned",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProductResponse" },
              },
            },
          },
          404: { $ref: "#/components/responses/NotFound" },
        },
      },
      patch: {
        tags: ["Products"],
        summary: "Update a product",
        security: [{ bearerAuth: [] }],
        description: "Requires an ADMIN or MANAGER role.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UpdateProductRequest" },
            },
          },
        },
        responses: {
          200: {
            description: "Product updated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProductMutationResponse" },
              },
            },
          },
          400: { $ref: "#/components/responses/BadRequest" },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
        },
      },
      delete: {
        tags: ["Products"],
        summary: "Archive a product",
        security: [{ bearerAuth: [] }],
        description: "Requires an ADMIN role. This operation soft-deletes the product.",
        responses: {
          200: {
            description: "Product archived",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/MessageResponse" },
              },
            },
          },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
        },
      },
    },
    "/api/v1/categories": {
      get: {
        tags: ["Categories"],
        summary: "List active categories",
        responses: {
          200: {
            description: "Categories returned",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean" },
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Category" },
                    },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Categories"],
        summary: "Create a category",
        security: [{ bearerAuth: [] }],
        description: "Requires an ADMIN or MANAGER role.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CategoryInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Category created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CategoryResponse" },
              },
            },
          },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
        },
      },
    },
    "/api/v1/categories/{id}": {
      parameters: [{ $ref: "#/components/parameters/ResourceId" }],
      get: {
        tags: ["Categories"],
        summary: "Get an active category",
        responses: {
          200: {
            description: "Category returned",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CategoryResponse" },
              },
            },
          },
          404: { $ref: "#/components/responses/NotFound" },
        },
      },
      patch: {
        tags: ["Categories"],
        summary: "Update a category",
        security: [{ bearerAuth: [] }],
        description: "Requires an ADMIN or MANAGER role.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CategoryUpdate" },
            },
          },
        },
        responses: {
          200: {
            description: "Category updated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CategoryResponse" },
              },
            },
          },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
        },
      },
      delete: {
        tags: ["Categories"],
        summary: "Deactivate a category",
        security: [{ bearerAuth: [] }],
        description: "Requires an ADMIN role. This operation soft-deletes the category.",
        responses: {
          200: {
            description: "Category deactivated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/MessageResponse" },
              },
            },
          },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
        },
      },
    },
  },
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
    parameters: {
      ResourceId: {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "string" },
      },
    },
    schemas: {
      CreateProductRequest: {
        type: "object",
        required: ["name", "description", "categoryId", "price"],
        properties: {
          name: { type: "string", minLength: 2, maxLength: 300 },
          description: { type: "string", minLength: 10 },
          shortDescription: { type: "string", maxLength: 500, nullable: true },
          brand: { type: "string", maxLength: 100, nullable: true },
          categoryId: { type: "string" },
          tags: { type: "array", items: { type: "string" }, default: [] },
          images: { type: "array", items: { type: "string", format: "uri" }, default: [] },
          price: { type: "number", minimum: 0 },
          compareAtPrice: { type: "number", minimum: 0, nullable: true },
          currency: { type: "string", minLength: 3, maxLength: 3, default: "INR" },
          specifications: { type: "object", additionalProperties: true },
          status: {
            type: "string",
            enum: ["DRAFT", "ACTIVE", "INACTIVE"],
            default: "DRAFT",
          },
          isFeatured: { type: "boolean", default: false },
        },
      },
      UpdateProductRequest: {
        type: "object",
        description: "All properties are optional; at least one must be provided.",
        properties: {
          name: { type: "string", minLength: 2, maxLength: 300 },
          description: { type: "string", minLength: 10 },
          shortDescription: { type: "string", maxLength: 500, nullable: true },
          brand: { type: "string", maxLength: 100, nullable: true },
          categoryId: { type: "string" },
          tags: { type: "array", items: { type: "string" } },
          images: { type: "array", items: { type: "string", format: "uri" } },
          price: { type: "number", minimum: 0 },
          compareAtPrice: { type: "number", minimum: 0, nullable: true },
          currency: { type: "string", minLength: 3, maxLength: 3 },
          specifications: { type: "object", additionalProperties: true },
          status: {
            type: "string",
            enum: ["DRAFT", "ACTIVE", "INACTIVE", "ARCHIVED"],
          },
          isFeatured: { type: "boolean" },
        },
      },
      Product: {
        type: "object",
        properties: {
          _id: { type: "string" },
          name: { type: "string" },
          description: { type: "string" },
          shortDescription: { type: "string", nullable: true },
          brand: { type: "string", nullable: true },
          categoryId: { oneOf: [{ type: "string" }, { $ref: "#/components/schemas/Category" }] },
          tags: { type: "array", items: { type: "string" } },
          images: { type: "array", items: { type: "string" } },
          price: { type: "number" },
          compareAtPrice: { type: "number", nullable: true },
          currency: { type: "string" },
          specifications: { type: "object", additionalProperties: true },
          status: { type: "string" },
          isFeatured: { type: "boolean" },
          averageRating: { type: "number" },
          reviewCount: { type: "integer" },
        },
      },
      ProductResponse: {
        type: "object",
        properties: {
          success: { type: "boolean" },
          data: {
            type: "object",
            properties: { product: { $ref: "#/components/schemas/Product" } },
          },
        },
      },
      ProductMutationResponse: {
        type: "object",
        properties: {
          success: { type: "boolean" },
          message: { type: "string" },
          product: { $ref: "#/components/schemas/Product" },
          data: {
            type: "object",
            properties: { product: { $ref: "#/components/schemas/Product" } },
          },
        },
      },
      ProductListResponse: {
        type: "object",
        properties: {
          success: { type: "boolean" },
          data: {
            type: "object",
            properties: {
              products: {
                type: "array",
                items: { $ref: "#/components/schemas/Product" },
              },
              pagination: {
                type: "object",
                properties: {
                  page: { type: "integer" },
                  limit: { type: "integer" },
                  total: { type: "integer" },
                  totalPages: { type: "integer" },
                  hasNextPage: { type: "boolean" },
                },
              },
            },
          },
        },
      },
      CategoryInput: {
        type: "object",
        required: ["name"],
        properties: {
          name: { type: "string" },
          description: { type: "string" },
          image: { type: "string" },
          parentId: { type: "string", nullable: true },
          isActive: { type: "boolean", default: true },
        },
      },
      CategoryUpdate: {
        type: "object",
        properties: {
          name: { type: "string" },
          description: { type: "string" },
          image: { type: "string" },
          parentId: { type: "string", nullable: true },
          isActive: { type: "boolean" },
        },
      },
      Category: {
        type: "object",
        properties: {
          _id: { type: "string" },
          name: { type: "string" },
          slug: { type: "string" },
          description: { type: "string" },
          image: { type: "string" },
          parentId: { type: "string", nullable: true },
          isActive: { type: "boolean" },
        },
      },
      CategoryResponse: {
        type: "object",
        properties: {
          success: { type: "boolean" },
          message: { type: "string" },
          data: { $ref: "#/components/schemas/Category" },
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
      Unauthorized: {
        description: "Authentication required or token invalid",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ErrorResponse" },
          },
        },
      },
      Forbidden: {
        description: "Insufficient permissions",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ErrorResponse" },
          },
        },
      },
      NotFound: {
        description: "Resource not found",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ErrorResponse" },
          },
        },
      },
    },
  },
};
