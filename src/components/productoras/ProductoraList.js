import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Alert } from 'react-bootstrap';
import { productoraService } from './../../services/productoraService';
import ProductoraForm from './ProductoraForm';
import ProductoraItem from './ProductoraItem';

const ProductoraList = () => {
  const [productoras, setProductoras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedProductora, setSelectedProductora] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    loadProductoras();
  }, []);

  const loadProductoras = async () => {
    try {
      setLoading(true);
      const response = await productoraService.getAll();
      setProductoras(response.data.data);
    } catch (error) {
      showAlert('Error al cargar las productoras', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 3000);
  };

  const handleShowModal = (productora = null) => {
    setSelectedProductora(productora);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProductora(null);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await productoraService.delete(deleteId);
      showAlert('Productora eliminada exitosamente', 'success');
      loadProductoras();
    } catch (error) {
      showAlert('Error al eliminar la productora', 'danger');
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
        <h2>Productoras</h2>
        <div>
          <button type="button" className="btn btn-primary" onClick={() => handleShowModal()}>
            <i class="bi bi-plus-square"></i> Nueva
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
              <th>Slogan</th>
              <th>Descripción</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productoras.map((productora) => (
              <ProductoraItem
                key={productora._id}
                productora={productora}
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
            {selectedProductora ? 'Editar Productora' : 'Nueva Productora'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ProductoraForm
            productora={selectedProductora}
            onSave={() => {
              handleCloseModal();
              loadProductoras();
              showAlert(selectedProductora ? 'Productora actualizada' : 'Productora creada', 'success');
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
          ¿Estás seguro de que quieres eliminar esta productora? Esta acción no se puede deshacer.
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

export default ProductoraList;