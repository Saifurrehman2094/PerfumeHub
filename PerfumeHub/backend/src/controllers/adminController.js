import prisma from "../config/db.js";

// ============================================
// PRODUCT MANAGEMENT
// ============================================

/**
 * Get all products for admin (including inactive)
 * GET /api/admin/products/all
 */
export const getAllProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 50 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        skip,
        take: parseInt(limit),
        include: {
          brand: {
            select: {
              id: true,
              name: true,
            },
          },
          category: {
            select: {
              id: true,
              name: true,
            },
          },
          images: {
            where: { isPrimary: true },
            take: 1,
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.product.count(),
    ]);

    res.json({
      success: true,
      data: {
        products,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create new product
 * POST /api/admin/products
 */
export const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      slug,
      description,
      price,
      compareAtPrice,
      sku,
      barcode,
      brandId,
      categoryId,
      stock,
      lowStockThreshold,
      volume,
      fragranceType,
      gender,
      isFeatured,
      imageUrl,
      images,
    } = req.body;

    // Prepare image data - handle both single imageUrl and multiple images
    let imageData = undefined;
    if (imageUrl) {
      // Single image URL from admin form
      imageData = {
        create: [
          {
            imageUrl: imageUrl,
            altText: name,
            isPrimary: true,
            displayOrder: 0,
          },
        ],
      };
    } else if (images && images.length > 0) {
      // Multiple images array
      imageData = {
        create: images.map((img, index) => ({
          imageUrl: img.url,
          altText: img.altText || name,
          isPrimary: index === 0,
          displayOrder: index,
        })),
      };
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        price: parseFloat(price),
        compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : null,
        sku,
        barcode,
        brandId: parseInt(brandId),
        categoryId: parseInt(categoryId),
        stock: parseInt(stock),
        lowStockThreshold: parseInt(lowStockThreshold) || 10,
        volume: volume ? parseInt(volume) : null,
        fragranceType,
        gender: gender.toUpperCase(),
        isFeatured: isFeatured || false,
        isActive: true,
        images: imageData,
      },
      include: {
        brand: true,
        category: true,
        images: true,
      },
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update product
 * PUT /api/admin/products/:id
 */
export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    // Convert numeric fields
    if (updateData.price) updateData.price = parseFloat(updateData.price);
    if (updateData.compareAtPrice)
      updateData.compareAtPrice = parseFloat(updateData.compareAtPrice);
    if (updateData.stock) updateData.stock = parseInt(updateData.stock);
    if (updateData.brandId) updateData.brandId = parseInt(updateData.brandId);
    if (updateData.categoryId)
      updateData.categoryId = parseInt(updateData.categoryId);

    const product = await prisma.product.update({
      where: { id: parseInt(id) },
      data: updateData,
      include: {
        brand: true,
        category: true,
        images: true,
      },
    });

    res.json({
      success: true,
      message: "Product updated successfully",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete product
 * DELETE /api/admin/products/:id
 */
export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    await prisma.product.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Toggle product active status
 * PATCH /api/admin/products/:id/toggle
 */
export const toggleProductStatus = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) },
    });

    const updatedProduct = await prisma.product.update({
      where: { id: parseInt(id) },
      data: { isActive: !product.isActive },
    });

    res.json({
      success: true,
      message: "Product status updated",
      data: { product: updatedProduct },
    });
  } catch (error) {
    next(error);
  }
};

// ============================================
// BRAND MANAGEMENT
// ============================================

/**
 * Create brand
 * POST /api/admin/brands
 */
export const createBrand = async (req, res, next) => {
  try {
    const { name, description, logoUrl } = req.body;

    const brand = await prisma.brand.create({
      data: {
        name,
        description,
        logoUrl,
        isActive: true,
      },
    });

    res.status(201).json({
      success: true,
      message: "Brand created successfully",
      data: { brand },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update brand
 * PUT /api/admin/brands/:id
 */
export const updateBrand = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, logoUrl, isActive } = req.body;

    const brand = await prisma.brand.update({
      where: { id: parseInt(id) },
      data: { name, description, logoUrl, isActive },
    });

    res.json({
      success: true,
      message: "Brand updated successfully",
      data: { brand },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete brand
 * DELETE /api/admin/brands/:id
 */
export const deleteBrand = async (req, res, next) => {
  try {
    const { id } = req.params;

    await prisma.brand.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: "Brand deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// ============================================
// CATEGORY MANAGEMENT
// ============================================

/**
 * Create category
 * POST /api/admin/categories
 */
export const createCategory = async (req, res, next) => {
  try {
    const { name, slug, description } = req.body;

    const category = await prisma.category.create({
      data: {
        name,
        slug,
        description,
        isActive: true,
      },
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: { category },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update category
 * PUT /api/admin/categories/:id
 */
export const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, slug, description, isActive } = req.body;

    const category = await prisma.category.update({
      where: { id: parseInt(id) },
      data: { name, slug, description, isActive },
    });

    res.json({
      success: true,
      message: "Category updated successfully",
      data: { category },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete category
 * DELETE /api/admin/categories/:id
 */
export const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    await prisma.category.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// ============================================
// ORDER MANAGEMENT
// ============================================

/**
 * Get all orders (admin)
 * GET /api/admin/orders
 */
export const getAllOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = {};
    if (status) {
      where.status = status;
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        skip,
        take: parseInt(limit),
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
          items: {
            include: {
              product: {
                select: {
                  name: true,
                  slug: true,
                  images: {
                    where: { isPrimary: true },
                    take: 1,
                  },
                },
              },
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.order.count({ where }),
    ]);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update order status
 * PATCH /api/admin/orders/:id/status
 */
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = [
      "PENDING",
      "CONFIRMED",
      "PROCESSING",
      "SHIPPED",
      "DELIVERED",
      "CANCELLED",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: { status },
      include: {
        user: {
          select: {
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    res.json({
      success: true,
      message: "Order status updated successfully",
      data: { order },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get dashboard statistics
 * GET /api/admin/stats
 */
export const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalProducts,
      totalOrders,
      totalUsers,
      pendingOrders,
      totalRevenue,
      lowStockProducts,
    ] = await Promise.all([
      prisma.product.count({ where: { isActive: true } }),
      prisma.order.count(),
      prisma.user.count({ where: { role: "CUSTOMER" } }),
      prisma.order.count({ where: { status: "PENDING" } }),
      prisma.order.aggregate({
        _sum: { totalAmount: true },
        where: { status: { not: "CANCELLED" } },
      }),
      prisma.product.findMany({
        where: {
          stock: { lte: prisma.product.fields.lowStockThreshold },
          isActive: true,
        },
        take: 5,
        select: {
          id: true,
          name: true,
          stock: true,
          lowStockThreshold: true,
        },
      }),
    ]);

    // Get recent orders
    const recentOrders = await prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });

    res.json({
      success: true,
      data: {
        stats: {
          totalProducts,
          totalOrders,
          totalUsers,
          pendingOrders,
          totalRevenue: totalRevenue._sum.totalAmount || 0,
          lowStockProducts: lowStockProducts.length,
        },
        recentOrders,
        lowStockProducts,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all users (admin)
 * GET /api/admin/users
 */
export const getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, role } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = {};
    if (role) {
      where.role = role;
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: parseInt(limit),
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phone: true,
          role: true,
          isActive: true,
          createdAt: true,
          _count: {
            select: {
              orders: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.user.count({ where }),
    ]);

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Toggle user active status
 * PATCH /api/admin/users/:id/toggle
 */
export const toggleUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });

    if (user.role === "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Cannot deactivate admin users",
      });
    }

    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { isActive: !user.isActive },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        isActive: true,
      },
    });

    res.json({
      success: true,
      message: "User status updated",
      data: { user: updatedUser },
    });
  } catch (error) {
    next(error);
  }
};
