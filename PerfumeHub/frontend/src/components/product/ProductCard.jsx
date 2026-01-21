import { Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { formatPrice, calculateDiscount } from "../../utils/helpers";

const ProductCard = ({ product }) => {
  const discount = calculateDiscount(product.compareAtPrice, product.price);
  const primaryImage =
    product.images?.find((img) => img.isPrimary) || product.images?.[0];

  return (
    <Card className="h-100 shadow-sm product-card">
      <Link to={`/products/${product.slug}`} className="text-decoration-none">
        <div className="position-relative">
          {primaryImage ? (
            <Card.Img
              variant="top"
              src={primaryImage.imageUrl}
              alt={product.name}
              style={{ height: "250px", objectFit: "cover" }}
            />
          ) : (
            <div
              className="bg-light d-flex align-items-center justify-content-center"
              style={{ height: "250px" }}
            >
              <span className="text-muted">No Image</span>
            </div>
          )}

          {product.isFeatured && (
            <Badge
              bg="warning"
              text="dark"
              className="position-absolute top-0 start-0 m-2"
            >
              ⭐ Featured
            </Badge>
          )}

          {discount > 0 && (
            <Badge bg="danger" className="position-absolute top-0 end-0 m-2">
              -{discount}%
            </Badge>
          )}

          {product.stock < product.lowStockThreshold && product.stock > 0 && (
            <Badge
              bg="warning"
              text="dark"
              className="position-absolute bottom-0 start-0 m-2"
            >
              Only {product.stock} left!
            </Badge>
          )}

          {product.stock === 0 && (
            <Badge
              bg="secondary"
              className="position-absolute bottom-0 start-0 m-2"
            >
              Out of Stock
            </Badge>
          )}
        </div>

        <Card.Body>
          <Card.Title className="text-truncate" style={{ fontSize: "1rem" }}>
            {product.name}
          </Card.Title>

          <div className="mb-2">
            <small className="text-muted">{product.brand?.name}</small>
            {product.volume && (
              <small className="text-muted ms-2">• {product.volume}ml</small>
            )}
          </div>

          <div className="d-flex align-items-center gap-2">
            <h5 className="mb-0 text-primary">{formatPrice(product.price)}</h5>
            {product.compareAtPrice &&
              product.compareAtPrice > product.price && (
                <small className="text-muted text-decoration-line-through">
                  {formatPrice(product.compareAtPrice)}
                </small>
              )}
          </div>
        </Card.Body>
      </Link>

      <Card.Footer className="bg-transparent border-0 pt-0">
        <Button
          as={Link}
          to={`/products/${product.slug}`}
          variant="primary"
          size="sm"
          className="w-100"
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? "Out of Stock" : "View Details"}
        </Button>
      </Card.Footer>
    </Card>
  );
};

export default ProductCard;
