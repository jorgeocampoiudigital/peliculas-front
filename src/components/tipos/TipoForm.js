import React, { useState, useEffect } from 'react';
import { Form, Button, Spinner } from 'react-bootstrap';
import { tipoService } from '../../services/tipoService';

const TipoForm = ({ tipo, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    estado: 'Activo'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (tipo) {
      setFormData({
        nombre: tipo.nombre || '',
        descripcion: tipo.descripcion || '',
        estado: tipo.estado || ''
      });
    }
  }, [tipo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (tipo) {
        await tipoService.update(tipo._id, formData);
      } else {
        await tipoService.create(formData);
      }
      onSave();
    } catch (error) {
      console.error('Error guardando tipo:', error);
      alert('Error al guardar el tipo');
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
          <i class="bi bi-check-square"></i> {loading ? <Spinner size="sm" /> : (tipo ? 'Actualizar' : 'Crear')}
        </Button>
      </div>
    </Form>
  );
};

export default TipoForm;