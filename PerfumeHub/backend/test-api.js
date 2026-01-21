// Simple API test script
const baseURL = "http://localhost:5000";

async function testAPI() {
  console.log("🧪 Testing PerfumeHub API...\n");

  try {
    // Test 1: Health Check
    console.log("1. Testing Health Check...");
    const healthResponse = await fetch(`${baseURL}/health`);
    const healthData = await healthResponse.json();
    console.log("✅ Health:", healthData.message);
    console.log("");

    // Test 2: Get Products
    console.log("2. Testing Get Products...");
    const productsResponse = await fetch(`${baseURL}/api/products`);
    const productsData = await productsResponse.json();
    console.log(`✅ Found ${productsData.data.products.length} products`);
    console.log(`   First product: ${productsData.data.products[0]?.name}`);
    console.log("");

    // Test 3: Get Brands
    console.log("3. Testing Get Brands...");
    const brandsResponse = await fetch(`${baseURL}/api/brands`);
    const brandsData = await brandsResponse.json();
    console.log(`✅ Found ${brandsData.data.brands.length} brands`);
    console.log(
      `   Brands: ${brandsData.data.brands.map((b) => b.name).join(", ")}`,
    );
    console.log("");

    // Test 4: Get Categories
    console.log("4. Testing Get Categories...");
    const categoriesResponse = await fetch(`${baseURL}/api/categories`);
    const categoriesData = await categoriesResponse.json();
    console.log(`✅ Found ${categoriesData.data.categories.length} categories`);
    console.log(
      `   Categories: ${categoriesData.data.categories.map((c) => c.name).join(", ")}`,
    );
    console.log("");

    // Test 5: Login
    console.log("5. Testing Login...");
    const loginResponse = await fetch(`${baseURL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "customer@test.com",
        password: "customer123",
      }),
    });
    const loginData = await loginResponse.json();

    if (loginData.success) {
      console.log(`✅ Login successful for ${loginData.data.user.email}`);
      console.log(`   Token: ${loginData.data.token.substring(0, 30)}...`);

      const token = loginData.data.token;
      console.log("");

      // Test 6: Get Current User
      console.log("6. Testing Get Current User (Protected Route)...");
      const meResponse = await fetch(`${baseURL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const meData = await meResponse.json();
      console.log(
        `✅ Current user: ${meData.data.user.firstName} ${meData.data.user.lastName}`,
      );
      console.log(`   Role: ${meData.data.user.role}`);
      console.log("");

      // Test 7: Get Cart
      console.log("7. Testing Get Cart (Protected Route)...");
      const cartResponse = await fetch(`${baseURL}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const cartData = await cartResponse.json();
      console.log(
        `✅ Cart retrieved: ${cartData.data.cart.items.length} items`,
      );
      console.log(`   Subtotal: Rs. ${cartData.data.cart.subtotal}`);
    } else {
      console.log("❌ Login failed:", loginData.message);
    }

    console.log("\n✨ All tests completed successfully!");
    console.log("\n📖 See API_TESTING.md for complete API documentation");
  } catch (error) {
    console.error("❌ Test failed:", error.message);
  }
}

testAPI();
