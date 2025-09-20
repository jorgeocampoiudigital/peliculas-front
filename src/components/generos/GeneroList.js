import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Alert } from 'react-bootstrap';
import { generoService } from './../../services/generoService';
import GeneroForm from './GeneroForm';
import GeneroItem from './GeneroItem';

const GeneroList = () => {
  const [generos, setGeneros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedGenero, setSelectedGenero] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    loadGeneros();
  }, []);

  const loadGeneros = async () => {
    try {
      setLoading(true);
      const response = await generoService.getAll();
      setGeneros(response.data.data);
    } catch (error) {
      showAlert('Error al cargar los géneros', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 3000);
  };

  const handleShowModal = (genero = null) => {
    setSelectedGenero(genero);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedGenero(null);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await generoService.delete(deleteId);
      showAlert('Género eliminado exitosamente', 'success');
      loadGeneros();
    } catch (error) {
      showAlert('Error al eliminar el género', 'danger');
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
        <h2>Géneros</h2>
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
              <th>Descripción</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {generos.map((genero) => (
              <GeneroItem
                key={genero._id}
                genero={genero}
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
            {selectedGenero ? 'Editar Género' : 'Nuevo Género'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <GeneroForm
            genero={selectedGenero}
            onSave={() => {
              handleCloseModal();
              loadGeneros();
              showAlert(selectedGenero ? 'Género actualizado' : 'Género creado', 'success');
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
          ¿Estás seguro de que quieres eliminar este género? Esta acción no se puede deshacer.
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

export default GeneroList;