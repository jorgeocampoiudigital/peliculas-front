import React, { useState, useEffect } from 'react';
import { Form, Button, Spinner } from 'react-bootstrap';
import { productoraService } from '../../services/productoraService';

const ProductoraForm = ({ productora, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    slogan: '',
    descripcion: '',
    estado: 'Activo'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (productora) {
      setFormData({
        nombre: productora.nombre || '',
        slogan: productora.slogan || '',
        descripcion: productora.descripcion || '',
        estado: productora.estado || 'Activo'
      });
    }
  }, [productora]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (productora) {
        await productoraService.update(productora._id, formData);
      } else {
        await productoraService.create(formData);
      }
      onSave();
    } catch (error) {
      console.error('Error guardando productora:', error);
      alert('Error al guardar el productora');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Nombre *</Form.Label>
        <Form.Control type="text" name="nombre" value={formData.nombre}
          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Slogan</Form.Label>
        <Form.Control type="text" name="slogan" value={formData.slogan}
          onChange={(e) => setFormData({ ...formData, slogan: e.target.value })}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Descripción</Form.Label>
        <Form.Control type="text" name="descripcion" value={formData.descripcion}
          onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Estado</Form.Label>
        <Form.Select name="estado" value={formData.estado}
          onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
        >
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </Form.Select>
      </Form.Group>

      <div className="d-flex justify-content-end gap-2">
        <Button type="button" className="btn btn-sm btn-secondary me-2" onClick={onCancel} disabled={loading}>
          <i class="bi bi-x-square"></i> Cancelar
        </Button>
        <Button className="btn btn-sm btn-primary" type="submit" disabled={loading}>
          <i class="bi bi-check-square"></i> {loading ? <Spinner size="sm" /> : (productora ? 'Actualizar' : 'Crear')}
        </Button>
      </div>
    </Form>
  );
};

export default ProductoraForm;