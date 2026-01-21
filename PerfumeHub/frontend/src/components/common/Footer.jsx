import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <Container>
        <Row>
          <Col md={4} className="mb-3">
            <h5>🌸 PerfumeHub</h5>
            <p className="text-muted">
              Your trusted destination for authentic imported perfumes in
              Pakistan.
            </p>
          </Col>

          <Col md={4} className="mb-3">
            <h6>Quick Links</h6>
            <ul className="list-unstyled">
              <li>
                <Link
                  to="/products"
                  className="text-muted text-decoration-none"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted text-decoration-none">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted text-decoration-none">
                  Contact
                </Link>
              </li>
            </ul>
          </Col>

          <Col md={4} className="mb-3">
            <h6>Contact Us</h6>
            <p className="text-muted mb-1">📧 info@perfumehub.pk</p>
            <p className="text-muted">📞 +92-300-1234567</p>
          </Col>
        </Row>

        <hr className="bg-secondary" />

        <Row>
          <Col className="text-center text-muted">
            <small>
              &copy; {new Date().getFullYear()} PerfumeHub. All rights reserved.
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
