import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Image,
  Alert,
  ListGroup,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";
import { FaTrash, FaShoppingBag } from "react-icons/fa";

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeItem, loading } = useCart();

  const handleQuantityChange = async (itemId, change) => {
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) return;

    const newQuantity = item.quantity + change;
    if (newQuantity < 1) return;

    // Check if exceeds stock
    if (newQuantity > item.product.stock) {
      alert(`Only ${item.product.stock} items available in stock`);
      return;
    }

    await updateQuantity(itemId, newQuantity);
  };

  const handleRemove = async (itemId) => {
    if (window.confirm("Remove this item from cart?")) {
      await removeItem(itemId);
    }
  };

  const calculateTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => {
      const price = item.product.discountPrice || item.product.price;
      return total + price * item.quantity;
    }, 0);
  };

  const getItemPrice = (item) => {
    return item.product.discountPrice || item.product.price;
  };

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={6} className="text-center">
            <FaShoppingBag size={64} className="text-muted mb-3" />
            <h3>Your Cart is Empty</h3>
            <p className="text-muted">
              Add some items to your cart to see them here.
            </p>
            <Button variant="primary" onClick={() => navigate("/products")}>
              Start Shopping
            </Button>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h2 className="mb-4">Shopping Cart</h2>

      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Body>
              <ListGroup variant="flush">
                {cart.items.map((item) => (
                  <ListGroup.Item key={item.id} className="px-0">
                    <Row className="align-items-center">
                      <Col xs={3} md={2}>
                        <Image
                          src={
                            item.product.images[0]?.imageUrl ||
                            "https://via.placeholder.com/100"
                          }
                          alt={item.product.name}
                          fluid
                          rounded
                          style={{
                            width: "100%",
                            height: "auto",
                            objectFit: "cover",
                          }}
                        />
                      </Col>

                      <Col xs={9} md={4}>
                        <h6 className="mb-1">{item.product.name}</h6>
                        <small className="text-muted">
                          {item.product.brand.name}
                        </small>
                        {item.product.stock < 5 && (
                          <div>
                            <small className="text-warning">
                              Only {item.product.stock} left!
                            </small>
                          </div>
                        )}
                      </Col>

                      <Col xs={12} md={3} className="mt-2 mt-md-0">
                        <div className="d-flex align-items-center">
                          <Button
                            size="sm"
                            variant="outline-secondary"
                            onClick={() => handleQuantityChange(item.id, -1)}
                            disabled={loading || item.quantity <= 1}
                          >
                            -
                          </Button>
                          <span className="mx-3">{item.quantity}</span>
                          <Button
                            size="sm"
                            variant="outline-secondary"
                            onClick={() => handleQuantityChange(item.id, 1)}
                            disabled={
                              loading || item.quantity >= item.product.stock
                            }
                          >
                            +
                          </Button>
                        </div>
                      </Col>

                      <Col xs={8} md={2} className="mt-2 mt-md-0">
                        <div>
                          <strong>
                            {formatPrice(getItemPrice(item) * item.quantity)}
                          </strong>
                          {item.product.discountPrice && (
                            <div>
                              <small className="text-muted text-decoration-line-through">
                                {formatPrice(
                                  item.product.price * item.quantity,
                                )}
                              </small>
                            </div>
                          )}
                        </div>
                      </Col>

                      <Col xs={4} md={1} className="text-end mt-2 mt-md-0">
                        <Button
                          variant="link"
                          className="text-danger p-0"
                          onClick={() => handleRemove(item.id)}
                          disabled={loading}
                        >
                          <FaTrash />
                        </Button>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="sticky-top" style={{ top: "100px" }}>
            <Card.Body>
              <h5 className="mb-3">Order Summary</h5>

              <div className="d-flex justify-content-between mb-2">
                <span>Items ({cart.items.length}):</span>
                <span>{formatPrice(calculateTotal())}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Shipping:</span>
                <span className="text-success">Calculated at checkout</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-3">
                <strong>Subtotal:</strong>
                <strong>{formatPrice(calculateTotal())}</strong>
              </div>

              <Alert variant="info" className="small mb-3">
                <strong>Free Shipping</strong> on orders over Rs. 5,000
              </Alert>

              <Button
                variant="primary"
                size="lg"
                className="w-100 mb-2"
                onClick={() => navigate("/checkout")}
                disabled={loading}
              >
                Proceed to Checkout
              </Button>

              <Button
                variant="outline-secondary"
                className="w-100"
                onClick={() => navigate("/products")}
              >
                Continue Shopping
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;
