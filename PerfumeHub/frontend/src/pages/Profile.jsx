import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
} from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/common/Loading";

const Profile = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      // TODO: Implement profile update API call
      // await authService.updateProfile(profileData);

      // For now, show success message
      setMessage({
        type: "success",
        text: "Profile updated successfully! (Feature coming soon)",
      });
    } catch (error) {
      setMessage({
        type: "danger",
        text: error.message || "Failed to update profile",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <Loading message="Loading profile..." />;
  }

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <h1 className="mb-4">My Profile</h1>

          {message.text && (
            <Alert
              variant={message.type}
              onClose={() => setMessage({ type: "", text: "" })}
              dismissible
            >
              {message.text}
            </Alert>
          )}

          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <h5 className="mb-4">Personal Information</h5>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>First Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="firstName"
                        value={profileData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Last Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="lastName"
                        value={profileData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleChange}
                    disabled
                  />
                  <Form.Text className="text-muted">
                    Email cannot be changed
                  </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    value={profileData.phone}
                    onChange={handleChange}
                    placeholder="+92-XXX-XXXXXXX"
                  />
                </Form.Group>

                <div className="d-flex justify-content-between align-items-center">
                  <div className="text-muted small">
                    <strong>Role:</strong>{" "}
                    <span className="badge bg-primary">{user.role}</span>
                  </div>
                  <Button type="submit" variant="primary" disabled={loading}>
                    {loading ? "Updating..." : "Update Profile"}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          <Card className="shadow-sm mt-4">
            <Card.Body className="p-4">
              <h5 className="mb-4">Account Statistics</h5>
              <Row className="text-center">
                <Col md={4} className="mb-3">
                  <div className="fs-1 mb-2">📦</div>
                  <h6 className="text-muted">Total Orders</h6>
                  <h4>-</h4>
                </Col>
                <Col md={4} className="mb-3">
                  <div className="fs-1 mb-2">💰</div>
                  <h6 className="text-muted">Total Spent</h6>
                  <h4>Rs. -</h4>
                </Col>
                <Col md={4} className="mb-3">
                  <div className="fs-1 mb-2">📅</div>
                  <h6 className="text-muted">Member Since</h6>
                  <h4>
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString()
                      : "-"}
                  </h4>
                </Col>
              </Row>
              <p className="text-center text-muted small mb-0">
                Order statistics coming soon
              </p>
            </Card.Body>
          </Card>

          <Card className="shadow-sm mt-4 border-danger">
            <Card.Body className="p-4">
              <h5 className="mb-3 text-danger">Change Password</h5>
              <p className="text-muted">
                To change your password, please contact support at
                support@perfumehub.com
              </p>
              <Button variant="outline-danger" disabled>
                Change Password (Coming Soon)
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;
