import React, { useState, useEffect } from 'react';
import { Form, Button, Spinner } from 'react-bootstrap';
import { generoService } from '../../services/generoService';

const GeneroForm = ({ genero, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    estado: 'Activo'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (genero) {
      setFormData({
        nombre: genero.nombre || '',
        descripcion: genero.descripcion || '',
        estado: genero.estado || 'Activo'
      });
    }
  }, [genero]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (genero) {
        await generoService.update(genero._id, formData);
      } else {
        await generoService.create(formData);
      }
      onSave();
    } catch (error) {
      console.error('Error guardando género:', error);
      alert('Error al guardar el género');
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
        <Form.Control as="textarea" rows={3} name="descripcion"
          value={formData.descripcion}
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
          <i class="bi bi-check-square"></i> {loading ? <Spinner size="sm" /> : (genero ? 'Actualizar' : 'Crear')}
        </Button>
      </div>
    </Form>
  );
};

export default GeneroForm;
