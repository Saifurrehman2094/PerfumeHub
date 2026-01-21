import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Button,
  Modal,
  Form,
  Tabs,
  Tab,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import Loading from "../components/common/Loading";
import adminService from "../services/adminService";
import { productService } from "../services/productService";

const AdminBrandsCategories = () => {
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBrandModal, setShowBrandModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);

  const [brandForm, setBrandForm] = useState({
    name: "",
    description: "",
    logoUrl: "",
  });

  const [categoryForm, setCategoryForm] = useState({
    name: "",
    slug: "",
    description: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [brandsData, categoriesData] = await Promise.all([
        productService.getBrands(),
        productService.getCategories(),
      ]);
      setBrands(brandsData.data.brands);
      setCategories(categoriesData.data.categories);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Brand Handlers
  const openBrandModal = (brand = null) => {
    if (brand) {
      setEditingBrand(brand);
      setBrandForm({
        name: brand.name,
        description: brand.description || "",
        logoUrl: brand.logoUrl || "",
      });
    } else {
      setEditingBrand(null);
      setBrandForm({ name: "", description: "", logoUrl: "" });
    }
    setShowBrandModal(true);
  };

  const handleBrandSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBrand) {
        await adminService.updateBrand(editingBrand.id, brandForm);
      } else {
        await adminService.createBrand(brandForm);
      }
      setShowBrandModal(false);
      loadData();
    } catch (error) {
      console.error("Error saving brand:", error);
      alert("Failed to save brand");
    }
  };

  const handleDeleteBrand = async (id) => {
    if (window.confirm("Are you sure you want to delete this brand?")) {
      try {
        await adminService.deleteBrand(id);
        loadData();
      } catch (error) {
        console.error("Error deleting brand:", error);
        alert("Failed to delete brand. It may have associated products.");
      }
    }
  };

  // Category Handlers
  const openCategoryModal = (category = null) => {
    if (category) {
      setEditingCategory(category);
      setCategoryForm({
        name: category.name,
        slug: category.slug,
        description: category.description || "",
      });
    } else {
      setEditingCategory(null);
      setCategoryForm({ name: "", slug: "", description: "" });
    }
    setShowCategoryModal(true);
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await adminService.updateCategory(editingCategory.id, categoryForm);
      } else {
        await adminService.createCategory(categoryForm);
      }
      setShowCategoryModal(false);
      loadData();
    } catch (error) {
      console.error("Error saving category:", error);
      alert("Failed to save category");
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await adminService.deleteCategory(id);
        loadData();
      } catch (error) {
        console.error("Error deleting category:", error);
        alert("Failed to delete category. It may have associated products.");
      }
    }
  };

  if (loading) {
    return <Loading message="Loading data..." />;
  }

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1>Manage Brands & Categories</h1>
        </Col>
        <Col md="auto">
          <Button as={Link} to="/admin" variant="outline-primary">
            Back to Dashboard
          </Button>
        </Col>
      </Row>

      <Tabs defaultActiveKey="brands" className="mb-3">
        {/* Brands Tab */}
        <Tab eventKey="brands" title="Brands">
          <Card>
            <Card.Header>
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">All Brands</h5>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => openBrandModal()}
                >
                  Add Brand
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {brands.map((brand) => (
                    <tr key={brand.id}>
                      <td>
                        <strong>{brand.name}</strong>
                      </td>
                      <td>{brand.description}</td>
                      <td>
                        <Button
                          size="sm"
                          variant="outline-primary"
                          onClick={() => openBrandModal(brand)}
                          className="me-1"
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-danger"
                          onClick={() => handleDeleteBrand(brand.id)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Tab>

        {/* Categories Tab */}
        <Tab eventKey="categories" title="Categories">
          <Card>
            <Card.Header>
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">All Categories</h5>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => openCategoryModal()}
                >
                  Add Category
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Slug</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <tr key={category.id}>
                      <td>
                        <strong>{category.name}</strong>
                      </td>
                      <td>
                        <code>{category.slug}</code>
                      </td>
                      <td>{category.description}</td>
                      <td>
                        <Button
                          size="sm"
                          variant="outline-primary"
                          onClick={() => openCategoryModal(category)}
                          className="me-1"
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-danger"
                          onClick={() => handleDeleteCategory(category.id)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>

      {/* Brand Modal */}
      <Modal show={showBrandModal} onHide={() => setShowBrandModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingBrand ? "Edit Brand" : "Add New Brand"}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleBrandSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Brand Name *</Form.Label>
              <Form.Control
                type="text"
                value={brandForm.name}
                onChange={(e) =>
                  setBrandForm({ ...brandForm, name: e.target.value })
                }
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={brandForm.description}
                onChange={(e) =>
                  setBrandForm({ ...brandForm, description: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Logo URL</Form.Label>
              <Form.Control
                type="text"
                value={brandForm.logoUrl}
                onChange={(e) =>
                  setBrandForm({ ...brandForm, logoUrl: e.target.value })
                }
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setShowBrandModal(false)}
            >
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingBrand ? "Update" : "Create"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Category Modal */}
      <Modal
        show={showCategoryModal}
        onHide={() => setShowCategoryModal(false)}
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {editingCategory ? "Edit Category" : "Add New Category"}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCategorySubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Category Name *</Form.Label>
              <Form.Control
                type="text"
                value={categoryForm.name}
                onChange={(e) =>
                  setCategoryForm({ ...categoryForm, name: e.target.value })
                }
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Slug *</Form.Label>
              <Form.Control
                type="text"
                value={categoryForm.slug}
                onChange={(e) =>
                  setCategoryForm({ ...categoryForm, slug: e.target.value })
                }
                required
              />
              <Form.Text className="text-muted">
                URL-friendly version (e.g., men-perfumes)
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={categoryForm.description}
                onChange={(e) =>
                  setCategoryForm({
                    ...categoryForm,
                    description: e.target.value,
                  })
                }
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setShowCategoryModal(false)}
            >
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingCategory ? "Update" : "Create"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default AdminBrandsCategories;
