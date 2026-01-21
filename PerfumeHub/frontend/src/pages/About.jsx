import { Container, Row, Col, Card } from "react-bootstrap";

const About = () => {
  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col>
          <h1 className="text-center mb-4">About PerfumeHub</h1>
          <p className="lead text-center text-muted">
            Your trusted destination for authentic imported perfumes in Pakistan
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={6} className="mb-4">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-4">
              <div className="text-primary fs-1 mb-3">🌟</div>
              <h3>Our Story</h3>
              <p className="text-muted">
                PerfumeHub was founded with a simple mission: to bring
                authentic, luxury fragrances to Pakistan. We understand the
                passion for premium perfumes and the difficulty in finding
                genuine imported products. That's why we've established direct
                relationships with authorized distributors to ensure every
                bottle we sell is 100% authentic.
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-4">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-4">
              <div className="text-primary fs-1 mb-3">✨</div>
              <h3>Why Choose Us?</h3>
              <ul className="text-muted">
                <li className="mb-2">
                  <strong>100% Authentic:</strong> All perfumes sourced from
                  authorized distributors
                </li>
                <li className="mb-2">
                  <strong>Premium Brands:</strong> Dior, Chanel, Tom Ford,
                  Creed, Versace, and more
                </li>
                <li className="mb-2">
                  <strong>Cash on Delivery:</strong> Pay when you receive your
                  order
                </li>
                <li className="mb-2">
                  <strong>Fast Delivery:</strong> Swift delivery across Pakistan
                </li>
                <li className="mb-2">
                  <strong>Customer Support:</strong> Dedicated support team to
                  help you
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col>
          <Card className="border-0 shadow-sm bg-light">
            <Card.Body className="p-4">
              <h3 className="text-center mb-4">Our Values</h3>
              <Row>
                <Col md={4} className="text-center mb-3">
                  <div className="fs-1 mb-2">🛡️</div>
                  <h5>Authenticity</h5>
                  <p className="text-muted small">
                    Every product comes with authenticity guarantee
                  </p>
                </Col>
                <Col md={4} className="text-center mb-3">
                  <div className="fs-1 mb-2">💎</div>
                  <h5>Quality</h5>
                  <p className="text-muted small">
                    We never compromise on product quality
                  </p>
                </Col>
                <Col md={4} className="text-center mb-3">
                  <div className="fs-1 mb-2">🤝</div>
                  <h5>Trust</h5>
                  <p className="text-muted small">
                    Building long-term relationships with our customers
                  </p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6} className="mb-4">
          <h3>Our Collection</h3>
          <p className="text-muted">
            We offer an extensive range of fragrances for men, women, and unisex
            options. From fresh and sporty to deep and mysterious, we have
            something for every preference and occasion. Our collection
            includes:
          </p>
          <ul className="text-muted">
            <li>Eau de Parfum (EDP)</li>
            <li>Eau de Toilette (EDT)</li>
            <li>Eau de Cologne (EDC)</li>
            <li>Parfum/Extrait de Parfum</li>
          </ul>
        </Col>
        <Col md={6} className="mb-4">
          <h3>Contact Us</h3>
          <p className="text-muted">
            Have questions? We're here to help! Reach out to us through:
          </p>
          <ul className="list-unstyled text-muted">
            <li className="mb-2">
              <strong>Email:</strong> support@perfumehub.com
            </li>
            <li className="mb-2">
              <strong>Phone:</strong> +92-300-1234567
            </li>
            <li className="mb-2">
              <strong>Address:</strong> Karachi, Pakistan
            </li>
            <li className="mb-2">
              <strong>Hours:</strong> Mon-Sat, 10:00 AM - 8:00 PM
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
};

export default About;
