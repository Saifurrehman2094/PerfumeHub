import { Link, useNavigate } from "react-router-dom";
import {
  Container,
  Nav,
  Navbar as BSNavbar,
  NavDropdown,
  Badge,
} from "react-bootstrap";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <BSNavbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <BSNavbar.Brand as={Link} to="/">
          <strong>🌸 PerfumeHub</strong>
        </BSNavbar.Brand>

        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />

        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/products">
              Products
            </Nav.Link>
            <Nav.Link as={Link} to="/about">
              About
            </Nav.Link>
          </Nav>
          <Nav>
            {isAuthenticated() ? (
              <>
                {!isAdmin() && (
                  <Nav.Link as={Link} to="/cart" className="position-relative">
                    🛒 Cart
                    {getCartCount() > 0 && (
                      <Badge
                        bg="danger"
                        pill
                        className="position-absolute top-0 start-100 translate-middle"
                      >
                        {getCartCount()}
                      </Badge>
                    )}
                  </Nav.Link>
                )}

                <NavDropdown
                  title={`Hi, ${user?.firstName}`}
                  id="user-dropdown"
                >
                  {isAdmin() ? (
                    <>
                      <NavDropdown.Item as={Link} to="/admin">
                        Admin Dashboard
                      </NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/admin/products">
                        Manage Products
                      </NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/admin/orders">
                        Manage Orders
                      </NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/admin/brands">
                        Manage Brands
                      </NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/admin/users">
                        Manage Users
                      </NavDropdown.Item>
                    </>
                  ) : (
                    <>
                      <NavDropdown.Item as={Link} to="/profile">
                        My Profile
                      </NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/orders">
                        My Orders
                      </NavDropdown.Item>
                    </>
                  )}
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/register">
                  Register
                </Nav.Link>
              </>
            )}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
