import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Badge,
  Button,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/common/Loading";
import adminService from "../services/adminService";

const AdminDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const data = await adminService.getDashboardStats();
      setStats(data.data.stats);
      setRecentOrders(data.data.recentOrders);
      setLowStockProducts(data.data.lowStockProducts);
    } catch (error) {
      console.error("Error loading dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      PENDING: "warning",
      CONFIRMED: "info",
      PROCESSING: "primary",
      SHIPPED: "secondary",
      DELIVERED: "success",
      CANCELLED: "danger",
    };
    return <Badge bg={statusConfig[status] || "secondary"}>{status}</Badge>;
  };

  if (loading) {
    return <Loading message="Loading dashboard..." />;
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Admin Dashboard</h1>
      <p className="text-muted mb-4">Welcome back, {user?.firstName}!</p>

      {/* Statistics Cards */}
      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <div className="display-6 text-primary mb-2">📦</div>
              <h3 className="mb-0">{stats?.totalProducts || 0}</h3>
              <p className="text-muted mb-0">Total Products</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <div className="display-6 text-success mb-2">🛒</div>
              <h3 className="mb-0">{stats?.totalOrders || 0}</h3>
              <p className="text-muted mb-0">Total Orders</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <div className="display-6 text-info mb-2">👥</div>
              <h3 className="mb-0">{stats?.totalUsers || 0}</h3>
              <p className="text-muted mb-0">Total Customers</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <div className="display-6 text-warning mb-2">⏳</div>
              <h3 className="mb-0">{stats?.pendingOrders || 0}</h3>
              <p className="text-muted mb-0">Pending Orders</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Revenue Card */}
      <Row className="mb-4">
        <Col md={12}>
          <Card className="bg-primary text-white">
            <Card.Body>
              <h5>Total Revenue</h5>
              <h2 className="mb-0">
                Rs. {parseFloat(stats?.totalRevenue || 0).toLocaleString()}
              </h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <Row className="mb-4">
        <Col md={12}>
          <Card>
            <Card.Body>
              <h5 className="mb-3">Quick Actions</h5>
              <div className="d-flex flex-wrap gap-2">
                <Button as={Link} to="/admin/products" variant="primary">
                  Manage Products
                </Button>
                <Button as={Link} to="/admin/orders" variant="success">
                  Manage Orders
                </Button>
                <Button as={Link} to="/admin/brands" variant="info">
                  Manage Brands
                </Button>
                <Button as={Link} to="/admin/categories" variant="warning">
                  Manage Categories
                </Button>
                <Button as={Link} to="/admin/users" variant="secondary">
                  Manage Users
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <Row className="mb-4">
          <Col md={12}>
            <Card className="border-warning">
              <Card.Header className="bg-warning text-dark">
                <h5 className="mb-0">⚠️ Low Stock Alert</h5>
              </Card.Header>
              <Card.Body>
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Current Stock</th>
                      <th>Threshold</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStockProducts.map((product) => (
                      <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>
                          <Badge bg="danger">{product.stock} units</Badge>
                        </td>
                        <td>{product.lowStockThreshold} units</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* Recent Orders */}
      <Row>
        <Col md={12}>
          <Card>
            <Card.Header>
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Recent Orders</h5>
                <Button as={Link} to="/admin/orders" variant="link" size="sm">
                  View All
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <Link to={`/admin/orders/${order.id}`}>
                          {order.orderNumber}
                        </Link>
                      </td>
                      <td>
                        {order.user.firstName} {order.user.lastName}
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>
                        Rs. {parseFloat(order.totalAmount).toLocaleString()}
                      </td>
                      <td>{getStatusBadge(order.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
