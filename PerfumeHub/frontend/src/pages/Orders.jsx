import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Card,
  Badge,
  Button,
  Spinner,
  Alert,
  Row,
  Col,
} from "react-bootstrap";
import { FaShoppingBag } from "react-icons/fa";
import { orderService } from "../services/orderService";
import { formatPrice, formatDate } from "../utils/helpers";

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await orderService.getMyOrders();
      setOrders(data.data.orders || []);
    } catch (err) {
      setError(err.message || "Failed to load orders");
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
        <p className="mt-3">Loading orders...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Error</Alert.Heading>
          <p>{error}</p>
          <Button variant="outline-danger" onClick={loadOrders}>
            Try Again
          </Button>
        </Alert>
      </Container>
    );
  }

  if (orders.length === 0) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={6} className="text-center">
            <FaShoppingBag size={64} className="text-muted mb-3" />
            <h3>No Orders Yet</h3>
            <p className="text-muted">You haven't placed any orders yet.</p>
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
      <h2 className="mb-4">My Orders</h2>

      {orders.map((order) => (
        <Card key={order.id} className="mb-3">
          <Card.Body>
            <Row className="align-items-center">
              <Col xs={12} md={3}>
                <div>
                  <strong>Order #{order.orderNumber}</strong>
                  <div className="text-muted small">
                    {formatDate(order.createdAt)}
                  </div>
                </div>
              </Col>

              <Col xs={6} md={2} className="mt-2 mt-md-0">
                <Badge bg={getStatusVariant(order.status)}>
                  {order.status}
                </Badge>
              </Col>

              <Col xs={6} md={2} className="mt-2 mt-md-0">
                <div className="text-muted small">Items</div>
                <strong>{order._count?.items || 0}</strong>
              </Col>

              <Col xs={6} md={3} className="mt-2 mt-md-0">
                <div className="text-muted small">Total Amount</div>
                <strong className="text-primary">
                  {formatPrice(order.totalAmount)}
                </strong>
              </Col>

              <Col xs={6} md={2} className="text-end mt-2 mt-md-0">
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => navigate(`/orders/${order.id}`)}
                >
                  View Details
                </Button>
              </Col>
            </Row>

            {/* Show first 2 items preview */}
            {order.items && order.items.length > 0 && (
              <div className="mt-3 pt-3 border-top">
                <div className="small text-muted">
                  {order.items.slice(0, 2).map((item, idx) => (
                    <span key={idx}>
                      {item.product.name} × {item.quantity}
                      {idx < Math.min(order.items.length, 2) - 1 && ", "}
                    </span>
                  ))}
                  {order.items.length > 2 && (
                    <span> and {order.items.length - 2} more...</span>
                  )}
                </div>
              </div>
            )}
          </Card.Body>
        </Card>
      ))}
    </Container>
  );
};

export default Orders;
