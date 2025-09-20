import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Alert } from 'react-bootstrap';
import { mediaService } from '../../services/mediaService';
import MediaForm from './MediaForm';
import MediaItem from './MediaItem';

const MediaList = () => {
  const [medias, setMedias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    loadMedias();
  }, []);

  const loadMedias = async () => {
    try {
      setLoading(true);
      const response = await mediaService.getAll();
      setMedias(response.data.data);
    } catch (error) {
      showAlert('Error al cargar las producciones', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 3000);
  };

  const handleShowModal = (media = null) => {
    setSelectedMedia(media);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedMedia(null);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await mediaService.delete(deleteId);
      showAlert('Producción eliminada exitosamente', 'success');
      loadMedias();
    } catch (error) {
      showAlert('Error al eliminar la producción', 'danger');
    } finally {
      setShowConfirm(false);
      setDeleteId(null);
    }
  };

  if (loading) {
    return (
      <Container>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Producciones</h2>
        <div>
          <button type="button" className="btn btn-primary" onClick={() => handleShowModal()}>
            <i class="bi bi-plus-square"></i> Nueva
          </button>
        </div>
      </div>

      {alert.show && (
        <Alert
          variant={alert.type}
          dismissible
          onClose={() => setAlert({ show: false, message: '', type: '' })}
        >
          {alert.message}
        </Alert>
      )}

      <div className="table-responsive rounded shadow-sm">
        <Table className="table table-hover table-sm">
          <thead className="table-primary">
            <tr>
              <th>Serial</th>
              <th>Título</th>
              <th>Año</th>
              <th>Género</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {medias.map((media) => (
              <MediaItem
                key={media._id}
                media={media}
                onEdit={handleShowModal}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </Table>
      </div>

      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedMedia ? 'Editar Producción' : 'Nueva Producción'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <MediaForm
            media={selectedMedia}
            onSave={() => {
              handleCloseModal();
              loadMedias();
              showAlert(
                selectedMedia ? 'Producción actualizada' : 'Producción creada',
                'success'
              );
            }}
            onCancel={handleCloseModal}
          />
        </Modal.Body>
      </Modal>

      <Modal show={showConfirm} onHide={() => setShowConfirm(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar eliminación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Estás seguro de que quieres eliminar esta producción? Esta acción no se puede deshacer.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirm(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default MediaList;