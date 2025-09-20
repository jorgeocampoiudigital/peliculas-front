import React, { useState, useEffect } from 'react';
import { Form, Button, Spinner } from 'react-bootstrap';
import { directorService } from '../../services/directorService';

const DirectorForm = ({ director, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nombres: '',
    estado: 'Activo'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (director) {
      setFormData({
        nombres: director.nombres || '',
        estado: director.estado || 'Activo'
      });
    }
  }, [director]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (director) {
        await directorService.update(director._id, formData);
      } else {
        await directorService.create(formData);
      }
      onSave();
    } catch (error) {
      console.error('Error guardando director:', error);
      alert('Error al guardar el director');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Nombres *</Form.Label>
        <Form.Control type="text" name="nombres" value={formData.nombres}
          onChange={(e) => setFormData({ ...formData, nombres: e.target.value })}
          required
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
          <i class="bi bi-check-square"></i> {loading ? <Spinner size="sm" /> : (director ? 'Actualizar' : 'Crear')}
        </Button>
      </div>
    </Form>
  );
};

export default DirectorForm;
