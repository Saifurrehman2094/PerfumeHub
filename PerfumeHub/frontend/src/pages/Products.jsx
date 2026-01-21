import { useState, useEffect } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import ProductGrid from "../components/product/ProductGrid";
import Loading from "../components/common/Loading";
import { productService } from "../services/productService";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: "",
    brandId: "",
    categoryId: "",
    gender: "",
  });

  useEffect(() => {
    fetchFilters();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchFilters = async () => {
    try {
      const [brandsData, categoriesData] = await Promise.all([
        productService.getBrands(),
        productService.getCategories(),
      ]);
      setBrands(brandsData.data.brands);
      setCategories(categoriesData.data.categories);
    } catch (error) {
      console.error("Error fetching filters:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts(filters);
      setProducts(data.data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({ search: "", brandId: "", categoryId: "", gender: "" });
  };

  return (
    <Container className="py-4">
      <h1 className="mb-4">Our Products</h1>

      <Row>
        {/* Filters Sidebar */}
        <Col md={3} className="mb-4">
          <div className="bg-light p-3 rounded">
            <h5 className="mb-3">Filters</h5>

            <Form.Group className="mb-3">
              <Form.Label>Search</Form.Label>
              <Form.Control
                type="text"
                name="search"
                placeholder="Search products..."
                value={filters.search}
                onChange={handleFilterChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Brand</Form.Label>
              <Form.Select
                name="brandId"
                value={filters.brandId}
                onChange={handleFilterChange}
              >
                <option value="">All Brands</option>
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select
                name="categoryId"
                value={filters.categoryId}
                onChange={handleFilterChange}
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Gender</Form.Label>
              <Form.Select
                name="gender"
                value={filters.gender}
                onChange={handleFilterChange}
              >
                <option value="">All</option>
                <option value="MEN">Men</option>
                <option value="WOMEN">Women</option>
                <option value="UNISEX">Unisex</option>
              </Form.Select>
            </Form.Group>

            <Button
              variant="secondary"
              size="sm"
              className="w-100"
              onClick={clearFilters}
            >
              Clear Filters
            </Button>
          </div>
        </Col>

        {/* Products Grid */}
        <Col md={9}>
          {loading ? (
            <Loading message="Loading products..." />
          ) : (
            <>
              <div className="mb-3">
                <small className="text-muted">
                  Showing {products.length} product
                  {products.length !== 1 ? "s" : ""}
                </small>
              </div>
              <ProductGrid products={products} />
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Products;
