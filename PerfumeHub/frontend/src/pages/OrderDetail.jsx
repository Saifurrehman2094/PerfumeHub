import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  ListGroup,
  Spinner,
  Alert,
  Button,
  Image,
} from "react-bootstrap";
import { FaArrowLeft } from "react-icons/fa";
import { orderService } from "../services/orderService";
import { formatPrice, formatDate } from "../utils/helpers";

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadOrder();
  }, [id]);

  const loadOrder = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await orderService.getOrderById(id);
      setOrder(data.data.order);
    } catch (err) {
      setError(err.message || "Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case "PENDING":
        return "warning";
      case "CONFIRMED":
        return "info";
      case "PROCESSING":
        return "primary";
      case "SHIPPED":
        return "secondary";
      case "DELIVERED":
        return "success";
      case "CANCELLED":
        return "danger";
      default:
        return "secondary";
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading order details...</p>
      </Container>
    );
  }

  if (error || !order) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Error</Alert.Heading>
          <p>{error || "Order not found"}</p>
          <Button variant="outline-danger" onClick={() => navigate("/orders")}>
            Back to Orders
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Button
        variant="link"
        className="mb-3 p-0"
        onClick={() => navigate("/orders")}
      >
        <FaArrowLeft className="me-2" />
        Back to Orders
      </Button>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Order #{order.orderNumber}</h2>
        <Badge bg={getStatusVariant(order.status)} className="fs-6">
          {order.status}
        </Badge>
      </div>

      <Row>
        <Col lg={8}>
          {/* Order Items */}
          <Card className="mb-4">
            <Card.Body>
              <h5 className="mb-3">Order Items</h5>
              <ListGroup variant="flush">
                {order.items.map((item) => (
                  <ListGroup.Item key={item.id} className="px-0">
                    <Row className="align-items-center">
                      <Col xs={3} md={2}>
                        <Image
                          src={
                            item.product?.images[0]?.imageUrl ||
                            "https://via.placeholder.com/80"
                          }
                          alt={item.productName}
                          fluid
                          rounded
                        />
                      </Col>
                      <Col xs={9} md={6}>
                        <h6 className="mb-1">{item.productName}</h6>
                        <small className="text-muted">
                          SKU: {item.productSku}
                        </small>
                        <div className="small">
                          {formatPrice(item.price)} × {item.quantity}
                        </div>
                      </Col>
                      <Col xs={12} md={4} className="text-md-end mt-2 mt-md-0">
                        <strong>
                          {formatPrice(item.price * item.quantity)}
                        </strong>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>

          {/* Order Notes */}
          {order.notes && (
            <Card className="mb-4">
              <Card.Body>
                <h5 className="mb-3">Order Notes</h5>
                <p className="mb-0">{order.notes}</p>
              </Card.Body>
            </Card>
          )}
        </Col>

        <Col lg={4}>
          {/* Order Summary */}
          <Card className="mb-4">
            <Card.Body>
              <h5 className="mb-3">Order Summary</h5>

              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Shipping:</span>
                <span>
                  {order.shippingCost === 0 ? (
                    <span className="text-success">FREE</span>
                  ) : (
                    formatPrice(order.shippingCost)
                  )}
                </span>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-3">
                <strong>Total:</strong>
                <strong className="text-primary fs-5">
                  {formatPrice(order.totalAmount)}
                </strong>
              </div>

              <Alert variant="secondary" className="small mb-0">
                <strong>Payment Method:</strong>
                <br />
                {order.paymentMethod === "COD"
                  ? "Cash on Delivery"
                  : order.paymentMethod}
              </Alert>
            </Card.Body>
          </Card>

          {/* Shipping Address */}
          <Card className="mb-4">
            <Card.Body>
              <h5 className="mb-3">Shipping Address</h5>
              <div>
                <strong>{order.shippingAddress.fullName}</strong>
              </div>
              <div>{order.shippingAddress.phone}</div>
              <div className="mt-2">
                {order.shippingAddress.address}
                <br />
                {order.shippingAddress.city}, {order.shippingAddress.postalCode}
              </div>
            </Card.Body>
          </Card>

          {/* Order Timeline */}
          <Card>
            <Card.Body>
              <h5 className="mb-3">Order Timeline</h5>
              <div className="small">
                <div className="mb-2">
                  <strong>Order Placed</strong>
                  <div className="text-muted">
                    {formatDate(order.createdAt)}
                  </div>
                </div>
                {order.updatedAt !== order.createdAt && (
                  <div>
                    <strong>Last Updated</strong>
                    <div className="text-muted">
                      {formatDate(order.updatedAt)}
                    </div>
                  </div>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default OrderDetail;
