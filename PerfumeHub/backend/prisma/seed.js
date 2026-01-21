import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/utils/password.js";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seeding...");

  // ============================================
  // 1. Create Admin User
  // ============================================
  console.log("👤 Creating admin user...");
  const adminPassword = await hashPassword("admin123");
  const admin = await prisma.user.upsert({
    where: { email: "admin@perfumehub.com" },
    update: {},
    create: {
      email: "admin@perfumehub.com",
      password: adminPassword,
      firstName: "Admin",
      lastName: "User",
      phone: "+92-300-1234567",
      role: "ADMIN",
      isActive: true,
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // ============================================
  // 2. Create Test Customer
  // ============================================
  console.log("👤 Creating test customer...");
  const customerPassword = await hashPassword("customer123");
  const customer = await prisma.user.upsert({
    where: { email: "customer@test.com" },
    update: {},
    create: {
      email: "customer@test.com",
      password: customerPassword,
      firstName: "John",
      lastName: "Doe",
      phone: "+92-321-9876543",
      role: "CUSTOMER",
      isActive: true,
    },
  });
  console.log("✅ Test customer created:", customer.email);

  // ============================================
  // 3. Create Brands
  // ============================================
  console.log("🏷️  Creating brands...");
  const brands = await Promise.all([
    prisma.brand.upsert({
      where: { name: "Dior" },
      update: {},
      create: {
        name: "Dior",
        description: "French luxury fashion house known for elegant fragrances",
        isActive: true,
      },
    }),
    prisma.brand.upsert({
      where: { name: "Chanel" },
      update: {},
      create: {
        name: "Chanel",
        description: "Iconic French brand with timeless perfumes",
        isActive: true,
      },
    }),
    prisma.brand.upsert({
      where: { name: "Tom Ford" },
      update: {},
      create: {
        name: "Tom Ford",
        description: "Luxury American brand with bold fragrances",
        isActive: true,
      },
    }),
    prisma.brand.upsert({
      where: { name: "Creed" },
      update: {},
      create: {
        name: "Creed",
        description: "Premium niche fragrance house",
        isActive: true,
      },
    }),
    prisma.brand.upsert({
      where: { name: "Versace" },
      update: {},
      create: {
        name: "Versace",
        description: "Italian luxury fashion and fragrances",
        isActive: true,
      },
    }),
  ]);
  console.log(`✅ ${brands.length} brands created`);

  // ============================================
  // 4. Create Categories
  // ============================================
  console.log("📂 Creating categories...");
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "men-perfumes" },
      update: {},
      create: {
        name: "Men's Perfumes",
        slug: "men-perfumes",
        description: "Fragrances designed for men",
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "women-perfumes" },
      update: {},
      create: {
        name: "Women's Perfumes",
        slug: "women-perfumes",
        description: "Fragrances designed for women",
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "unisex-perfumes" },
      update: {},
      create: {
        name: "Unisex Perfumes",
        slug: "unisex-perfumes",
        description: "Fragrances for everyone",
        isActive: true,
      },
    }),
    prisma.category.upsert({
      where: { slug: "luxury-collection" },
      update: {},
      create: {
        name: "Luxury Collection",
        slug: "luxury-collection",
        description: "Premium and niche fragrances",
        isActive: true,
      },
    }),
  ]);
  console.log(`✅ ${categories.length} categories created`);

  // ============================================
  // 5. Create Sample Products
  // ============================================
  console.log("🛍️  Creating sample products...");

  // Dior Sauvage
  await prisma.product.upsert({
    where: { sku: "DIOR-SAU-100" },
    update: {},
    create: {
      name: "Dior Sauvage Eau de Toilette",
      slug: "dior-sauvage-edt-100ml",
      description:
        "A radically fresh composition, dictated by a name that has the ring of a manifesto. A scent that embodies unbridled wilderness under a desert sky",
      price: 18500,
      compareAtPrice: 22000,
      sku: "DIOR-SAU-100",
      barcode: "3348901419673",
      brandId: brands[0].id,
      categoryId: categories[0].id,
      stock: 25,
      lowStockThreshold: 5,
      volume: 100,
      fragranceType: "Eau de Toilette",
      gender: "MEN",
      isFeatured: true,
      isActive: true,
      images: {
        create: [
          {
            imageUrl:
              "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop",
            altText: "Dior Sauvage Eau de Toilette",
            isPrimary: true,
            displayOrder: 0,
          },
        ],
      },
    },
  });

  // Chanel No. 5
  await prisma.product.upsert({
    where: { sku: "CHAN-NO5-100" },
    update: {},
    create: {
      name: "Chanel No. 5 Eau de Parfum",
      slug: "chanel-no5-edp-100ml",
      description:
        "The very essence of femininity housed in an iconic bottle with a minimalist design. A floral bouquet composed around May Rose and Jasmine",
      price: 25000,
      compareAtPrice: 28500,
      sku: "CHAN-NO5-100",
      barcode: "3145891355406",
      brandId: brands[1].id,
      categoryId: categories[1].id,
      stock: 15,
      lowStockThreshold: 5,
      volume: 100,
      fragranceType: "Eau de Parfum",
      gender: "WOMEN",
      isFeatured: true,
      isActive: true,
      images: {
        create: [
          {
            imageUrl:
              "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop",
            altText: "Chanel No. 5 Eau de Parfum",
            isPrimary: true,
            displayOrder: 0,
          },
        ],
      },
    },
  });

  // Tom Ford Black Orchid
  await prisma.product.upsert({
    where: { sku: "TF-BO-100" },
    update: {},
    create: {
      name: "Tom Ford Black Orchid",
      slug: "tom-ford-black-orchid-100ml",
      description:
        "A luxurious and sensual fragrance of rich dark accords and an alluring potion of black orchids and spice",
      price: 32000,
      compareAtPrice: 35000,
      sku: "TF-BO-100",
      barcode: "888066001625",
      brandId: brands[2].id,
      categoryId: categories[2].id,
      stock: 12,
      lowStockThreshold: 5,
      volume: 100,
      fragranceType: "Eau de Parfum",
      gender: "UNISEX",
      isFeatured: true,
      isActive: true,
      images: {
        create: [
          {
            imageUrl:
              "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&h=500&fit=crop",
            altText: "Tom Ford Black Orchid",
            isPrimary: true,
            displayOrder: 0,
          },
        ],
      },
    },
  });

  // Creed Aventus
  await prisma.product.upsert({
    where: { sku: "CREED-AVE-100" },
    update: {},
    create: {
      name: "Creed Aventus",
      slug: "creed-aventus-100ml",
      description:
        "Celebrates strength, vision and success. Inspired by the dramatic life of war, peace and romance. Pineapple, birch and musk notes",
      price: 45000,
      compareAtPrice: 50000,
      sku: "CREED-AVE-100",
      barcode: "3508441001114",
      brandId: brands[3].id,
      categoryId: categories[3].id,
      stock: 8,
      lowStockThreshold: 3,
      volume: 100,
      fragranceType: "Eau de Parfum",
      gender: "MEN",
      isFeatured: true,
      isActive: true,
      images: {
        create: [
          {
            imageUrl:
              "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=500&fit=crop",
            altText: "Creed Aventus",
            isPrimary: true,
            displayOrder: 0,
          },
        ],
      },
    },
  });

  // Versace Eros
  await prisma.product.upsert({
    where: { sku: "VERS-ER-100" },
    update: {},
    create: {
      name: "Versace Eros",
      slug: "versace-eros-100ml",
      description:
        "Masculine and confident, the Eros Eau de Toilette is a fragrance for a strong, passionate man, who is master of himself",
      price: 15500,
      compareAtPrice: 18000,
      sku: "VERS-ER-100",
      barcode: "8011003823437",
      brandId: brands[4].id,
      categoryId: categories[0].id,
      stock: 30,
      lowStockThreshold: 10,
      volume: 100,
      fragranceType: "Eau de Toilette",
      gender: "MEN",
      isFeatured: false,
      isActive: true,
      images: {
        create: [
          {
            imageUrl:
              "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=500&fit=crop",
            altText: "Versace Eros",
            isPrimary: true,
            displayOrder: 0,
          },
        ],
      },
    },
  });

  console.log("✅ Sample products created");

  console.log("\n✨ Database seeding completed successfully!");
  console.log("\n📝 Test Credentials:");
  console.log("Admin: admin@perfumehub.com / admin123");
  console.log("Customer: customer@test.com / customer123");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
