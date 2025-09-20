import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Alert } from 'react-bootstrap';
import { tipoService } from './../../services/tipoService';
import TipoForm from './TipoForm';
import TipoItem from './TipoItem';

const TipoList = () => {
  const [tipos, setTipos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedTipo, setSelectedTipo] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    loadTipos();
  }, []);

  const loadTipos = async () => {
    try {
      setLoading(true);
      const response = await tipoService.getAll();
      setTipos(response.data.data);
    } catch (error) {
      showAlert('Error al cargar las tipos', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 3000);
  };

  const handleShowModal = (tipo = null) => {
    setSelectedTipo(tipo);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedTipo(null);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await tipoService.delete(deleteId);
      showAlert('Tipo eliminado exitosamente', 'success');
      loadTipos();
    } catch (error) {
      showAlert('Error al eliminar el tipo', 'danger');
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
        <h2>Tipos</h2>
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
            {tipos.map((tipo) => (
              <TipoItem
                key={tipo._id}
                tipo={tipo}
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
            {selectedTipo ? 'Editar tipo' : 'Nueva tipo'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <TipoForm
            tipo={selectedTipo}
            onSave={() => {
              handleCloseModal();
              loadTipos();
              showAlert(selectedTipo ? 'tipo actualizado' : 'tipo creado', 'success');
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
          ¿Estás seguro de que quieres eliminar este tipo? Esta acción no se puede deshacer.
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

export default TipoList;