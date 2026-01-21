import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import ProductGrid from "../components/product/ProductGrid";
import Loading from "../components/common/Loading";
import { productService } from "../services/productService";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // If admin, redirect to dashboard
    if (isAdmin()) {
      navigate("/admin");
      return;
    }
    fetchFeaturedProducts();
  }, [isAdmin, navigate]);

  const fetchFeaturedProducts = async () => {
    try {
      const data = await productService.getFeaturedProducts(8);
      setFeaturedProducts(data.data.products);
    } catch (error) {
      console.error("Error fetching featured products:", error);
    } finally {
      setLoading(false);
    }
  };

  // Don't render anything for admin - they're being redirected
  if (isAdmin()) {
    return <Loading message="Redirecting to dashboard..." />;
  }

  return (
    <>
      {/* Hero Section */}
      <div className="bg-dark text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold mb-3">
                Premium Imported Perfumes
              </h1>
              <p className="lead mb-4">
                Discover authentic luxury fragrances from world-renowned brands,
                delivered to your doorstep in Pakistan.
              </p>
              <Button as={Link} to="/products" variant="light" size="lg">
                Shop Now
              </Button>
            </Col>
            <Col md={6} className="text-center">
              <div className="display-1">🌸</div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="py-5">
        <Row className="text-center">
          <Col md={4} className="mb-4">
            <div className="fs-1 mb-3">✨</div>
            <h4>100% Authentic</h4>
            <p className="text-muted">
              Only genuine imported perfumes from authorized distributors
            </p>
          </Col>
          <Col md={4} className="mb-4">
            <div className="fs-1 mb-3">🚚</div>
            <h4>Cash on Delivery</h4>
            <p className="text-muted">
              Pay when you receive your order - safe and convenient
            </p>
          </Col>
          <Col md={4} className="mb-4">
            <div className="fs-1 mb-3">⭐</div>
            <h4>Premium Quality</h4>
            <p className="text-muted">
              Carefully curated selection of luxury fragrances
            </p>
          </Col>
        </Row>
      </Container>

      {/* Featured Products Section */}
      <Container className="py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Featured Products</h2>
          <Button as={Link} to="/products" variant="outline-primary">
            View All
          </Button>
        </div>

        {loading ? (
          <Loading message="Loading featured products..." />
        ) : (
          <ProductGrid products={featuredProducts} />
        )}
      </Container>

      {/* Call to Action */}
      <div className="bg-primary text-white py-5">
        <Container className="text-center">
          <h2 className="mb-3">Ready to Find Your Signature Scent?</h2>
          <p className="lead mb-4">
            Browse our complete collection of imported perfumes
          </p>
          <Button as={Link} to="/products" variant="light" size="lg">
            Explore Products
          </Button>
        </Container>
      </div>
    </>
  );
};

export default Home;
