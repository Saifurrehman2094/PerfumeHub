import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Image,
  Button,
  Badge,
  Card,
  Alert,
  Spinner,
} from "react-bootstrap";
import { FaShoppingCart, FaHeart, FaArrowLeft } from "react-icons/fa";
import { productService } from "../services/productService";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";
import ProductCard from "../components/product/ProductCard";

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    loadProduct();
  }, [slug]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await productService.getProductBySlug(slug);
      setProduct(data.data.product);

      // Load related products from same category
      if (data.data.product && data.data.product.categoryId) {
        const related = await productService.getAllProducts({
          categoryId: data.data.product.categoryId,
          limit: 4,
        });
        setRelatedProducts(
          related.data.products
            .filter((p) => p.id !== data.data.product.id)
            .slice(0, 4),
        );
      }
    } catch (err) {
      setError(err.message || "Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate("/login", { state: { from: `/products/${slug}` } });
      return;
    }

    try {
      setAddingToCart(true);
      await addToCart(product.id, quantity);
      // Show success message
      alert("Product added to cart!");
    } catch (err) {
      alert(err.message || "Failed to add to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  const handleQuantityChange = (change) => {
    const newQty = quantity + change;
    if (newQty >= 1 && newQty <= product.stock) {
      setQuantity(newQty);
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading product...</p>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Error</Alert.Heading>
          <p>{error || "Product not found"}</p>
          <Button
            variant="outline-danger"
            onClick={() => navigate("/products")}
          >
            Back to Products
          </Button>
        </Alert>
      </Container>
    );
  }

  const mainImage =
    product.images && product.images.length > 0
      ? product.images[selectedImage].imageUrl
      : "https://via.placeholder.com/500";

  const discountPercentage = product.discountPrice
    ? Math.round(
        ((product.price - product.discountPrice) / product.price) * 100,
      )
    : 0;

  return (
    <Container className="py-5">
      <Button
        variant="link"
        className="mb-3 p-0"
        onClick={() => navigate("/products")}
      >
        <FaArrowLeft className="me-2" />
        Back to Products
      </Button>

      <Row>
        {/* Product Images */}
        <Col md={6}>
          <Card className="mb-3">
            <Card.Body>
              <Image
                src={mainImage}
                alt={product.name}
                fluid
                className="mb-3"
                style={{ width: "100%", height: "400px", objectFit: "cover" }}
              />

              {product.images && product.images.length > 1 && (
                <div className="d-flex gap-2 overflow-auto">
                  {product.images.map((img, idx) => (
                    <Image
                      key={idx}
                      src={img.imageUrl}
                      alt={`${product.name} ${idx + 1}`}
                      thumbnail
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "cover",
                        cursor: "pointer",
                        border:
                          selectedImage === idx ? "2px solid #0d6efd" : "none",
                      }}
                      onClick={() => setSelectedImage(idx)}
                    />
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        {/* Product Info */}
        <Col md={6}>
          <h2 className="mb-2">{product.name}</h2>
          <p className="text-muted mb-3">{product.brand.name}</p>

          {/* Price */}
          <div className="mb-3">
            {product.discountPrice ? (
              <>
                <h3 className="text-primary d-inline me-3">
                  {formatPrice(product.discountPrice)}
                </h3>
                <span className="text-muted text-decoration-line-through">
                  {formatPrice(product.price)}
                </span>
                <Badge bg="danger" className="ms-2">
                  {discountPercentage}% OFF
                </Badge>
              </>
            ) : (
              <h3 className="text-primary">{formatPrice(product.price)}</h3>
            )}
          </div>

          {/* Stock Status */}
          <div className="mb-3">
            {product.stock > 0 ? (
              <>
                <Badge bg="success" className="me-2">
                  In Stock
                </Badge>
                {product.stock < 10 && (
                  <span className="text-warning small">
                    Only {product.stock} left!
                  </span>
                )}
              </>
            ) : (
              <Badge bg="danger">Out of Stock</Badge>
            )}
          </div>

          {/* Description */}
          <Card className="mb-3">
            <Card.Body>
              <h5>Description</h5>
              <p>{product.description}</p>
            </Card.Body>
          </Card>

          {/* Product Details */}
          <Card className="mb-3">
            <Card.Body>
              <h5>Product Details</h5>
              <Row>
                <Col xs={6}>
                  <strong>Volume:</strong>
                  <p>{product.volume}</p>
                </Col>
                <Col xs={6}>
                  <strong>Fragrance Type:</strong>
                  <p>{product.fragranceType}</p>
                </Col>
                <Col xs={6}>
                  <strong>Category:</strong>
                  <p>{product.category.name}</p>
                </Col>
                <Col xs={6}>
                  <strong>Brand:</strong>
                  <p>{product.brand.name}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Add to Cart */}
          {product.stock > 0 && (
            <Card>
              <Card.Body>
                <Row className="align-items-center">
                  <Col xs={12} md={5} className="mb-3 mb-md-0">
                    <div className="d-flex align-items-center justify-content-center">
                      <Button
                        variant="outline-secondary"
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                      >
                        -
                      </Button>
                      <span className="mx-4 fs-5">{quantity}</span>
                      <Button
                        variant="outline-secondary"
                        onClick={() => handleQuantityChange(1)}
                        disabled={quantity >= product.stock}
                      >
                        +
                      </Button>
                    </div>
                  </Col>

                  <Col xs={12} md={7}>
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-100"
                      onClick={handleAddToCart}
                      disabled={addingToCart}
                    >
                      {addingToCart ? (
                        <>
                          <Spinner
                            as="span"
                            animation="border"
                            size="sm"
                            className="me-2"
                          />
                          Adding...
                        </>
                      ) : (
                        <>
                          <FaShoppingCart className="me-2" />
                          Add to Cart
                        </>
                      )}
                    </Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-5">
          <h3 className="mb-4">Related Products</h3>
          <Row>
            {relatedProducts.map((p) => (
              <Col key={p.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
                <ProductCard product={p} />
              </Col>
            ))}
          </Row>
        </div>
      )}
    </Container>
  );
};

export default ProductDetail;
