import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Alert } from 'react-bootstrap';
import { directorService } from './../../services/directorService';
import DirectorForm from './DirectorForm';
import DirectorItem from './DirectorItem';

const DirectorList = () => {
  const [directores, setDirectores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedDirector, setSelectedDirector] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    loadDirectores();
  }, []);

  const loadDirectores = async () => {
    try {
      setLoading(true);
      const response = await directorService.getAll();
      setDirectores(response.data.data);
    } catch (error) {
      showAlert('Error al cargar los directores', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 3000);
  };

  const handleShowModal = (director = null) => {
    setSelectedDirector(director);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedDirector(null);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await directorService.delete(deleteId);
      showAlert('Director eliminado exitosamente', 'success');
      loadDirectores();
    } catch (error) {
      showAlert('Error al eliminar el director', 'danger');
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
        <h2>Directores</h2>
        <div>
          <button type="button" className="btn btn-primary" onClick={() => handleShowModal()}>
            <i class="bi bi-plus-square"></i> Nuevo
          </button>
        </div>
          
      </div>

      {alert.show && (
        <Alert variant={alert.type} dismissible onClose={() => setAlert({ show: false, message: '', type: '' })}>
          {alert.message}
        </Alert>
      )}

      <div className='table-responsive rounded shadow-sm'>
        <Table className='table table-hover table-sm'>
          <thead className='table-primary'>
            <tr>
              <th>Nombre</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {directores.map((director) => (
              <DirectorItem
                key={director._id}
                director={director}
                onEdit={handleShowModal}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </Table>
      </div>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedDirector ? 'Editar Director' : 'Nuevo Director'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <DirectorForm
            director={selectedDirector}
            onSave={() => {
              handleCloseModal();
              loadDirectores();
              showAlert(selectedDirector ? 'Director actualizado' : 'Director creado', 'success');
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
          ¿Estás seguro de que quieres eliminar este director? Esta acción no se puede deshacer.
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

export default DirectorList;
