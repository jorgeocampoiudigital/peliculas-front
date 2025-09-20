import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner, Modal, Button } from "react-bootstrap";
import { mediaService } from "../../services/mediaService";

const Home = () => {
  const [medias, setMedias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMedia, setSelectedMedia] = useState(null);

  useEffect(() => {
    loadMedias();
  }, []);

  const loadMedias = async () => {
    try {
      setLoading(true);
      const response = await mediaService.getAll();
      setMedias(response.data.data.filter(item => item.estado === 'Activo'));
    } catch (error) {
      console.error("Error cargando producciones", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <h2 className="mb-4">Catálogo</h2>
      <Row>
        {medias.map((media) => (
          <Col key={media._id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card className="h-100 shadow-sm media-card" onClick={() => setSelectedMedia(media)} style={{ cursor: "pointer" }}>
              <Card.Img variant="top" src={media.imagenPortada || "https://via.placeholder.com/300x400?text=Sin+Portada"} alt={media.titulo} style={{ height: "350px", objectFit: "cover" }}/>
              <Card.Body>
                <Card.Title>{media.titulo && media.titulo.length > 20 ? media.titulo.substring(0, 20) + "...": media.titulo}</Card.Title>
                <Card.Text className="text-muted" style={{ fontSize: "0.9rem" }}>
                  {media.sinopsis?.substring(0, 70)}...
                </Card.Text>
                <div>
                  <span className="badge bg-info me-2">{media.anioEstreno}</span>
                  <span className="badge bg-primary">{media.tipo?.nombre}</span>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={!!selectedMedia} onHide={() => setSelectedMedia(null)} size="lg">
        {selectedMedia && (<>
            <Modal.Header closeButton>
              <Modal.Title>{selectedMedia.titulo}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Row>
                <Col md={5}>
                  <img src={ selectedMedia.imagenPortada || "https://via.placeholder.com/400x500?text=Sin+Portada" } alt={selectedMedia.titulo} className="img-fluid rounded shadow-sm"/>
                </Col>
                <Col md={7}>
                  <h5>Sinopsis</h5>
                  <p>{selectedMedia.sinopsis}</p>
                  <p><strong>Año:</strong> {selectedMedia.anioEstreno}</p>
                  <p><strong>Género:</strong> {selectedMedia.genero?.nombre}</p>
                  <p><strong>Director:</strong> {selectedMedia.director?.nombres}</p>
                  <p><strong>Productora:</strong> {selectedMedia.productora?.nombre}</p>
                  <p><strong>Tipo:</strong> {selectedMedia.tipo?.nombre}</p>
                </Col>
              </Row>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setSelectedMedia(null)}>
                Cerrar
              </Button>
              {selectedMedia.url && (
                <Button variant="primary" as="a" href={selectedMedia.url} target="_blank" rel="noopener noreferrer">
                  Ver ahora
                </Button>
              )}
            </Modal.Footer>
          </>
        )}
      </Modal>
    </Container>
  );
};

export default Home;
