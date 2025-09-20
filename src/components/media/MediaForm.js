import React, { useState, useEffect } from 'react';
import { Form, Button, Spinner } from 'react-bootstrap';
import { mediaService } from '../../services/mediaService';
import { generoService } from '../../services/generoService';
import { directorService } from '../../services/directorService';
import { productoraService } from '../../services/productoraService';
import { tipoService } from '../../services/tipoService';

const MediaForm = ({ media, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    serial: '',
    titulo: '',
    sinopsis: '',
    url: '',
    imagen: '',
    anio: '',
    genero: '',
    director: '',
    productora: '',
    tipo: '',
    estado: 'Activo'
  });

  const [loading, setLoading] = useState(false);
  const [generos, setGeneros] = useState([]);
  const [directores, setDirectores] = useState([]);
  const [productoras, setProductoras] = useState([]);
  const [tipos, setTipos] = useState([]);

  useEffect(() => {
    if (media) {
      setFormData({
        serial: media.serial || '',
        titulo: media.titulo || '',
        sinopsis: media.sinopsis || '',
        url: media.url || '',
        imagenPortada: media.imagenPortada || '',
        anioEstreno: media.anioEstreno || '',
        genero: media.genero?._id || '',
        director: media.director?._id || '',
        productora: media.productora?._id || '',
        tipo: media.tipo?._id || '',
        estado: media.estado || 'Activo'
      });
    }
  }, [media]);

  useEffect(() => {
    const loadData = async () => {
      const g = await generoService.getAll();
      const d = await directorService.getAll();
      const p = await productoraService.getAll();
      const t = await tipoService.getAll();
      setGeneros(g.data.data.filter(item => item.estado === 'Activo'));
      setDirectores(d.data.data.filter(item => item.estado === 'Activo'));
      setProductoras(p.data.data.filter(item => item.estado === 'Activo'));
      setTipos(t.data.data.filter(item => item.estado === 'Activo'));
    };
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (media) {
        await mediaService.update(media._id, formData);
      } else {
        await mediaService.create(formData);
      }
      onSave();
    } catch (error) {
      console.error('Error guardando media:', error);
      alert('Error al guardar la producción');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Serial *</Form.Label>
        <Form.Control
          type="text"
          value={formData.serial}
          onChange={(e) => setFormData({ ...formData, serial: e.target.value })}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Título *</Form.Label>
        <Form.Control
          type="text"
          value={formData.titulo}
          onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Sinopsis</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={formData.sinopsis}
          onChange={(e) => setFormData({ ...formData, sinopsis: e.target.value })}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>URL *</Form.Label>
        <Form.Control
          type="url"
          value={formData.url}
          onChange={(e) => setFormData({ ...formData, url: e.target.value })}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Imagen (URL) *</Form.Label>
        <Form.Control
          type="text"
          value={formData.imagenPortada}
          onChange={(e) => setFormData({ ...formData, imagenPortada: e.target.value })}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Año de Estreno</Form.Label>
        <Form.Control
          type="number"
          value={formData.anioEstreno}
          onChange={(e) => setFormData({ ...formData, anioEstreno: e.target.value })}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Género</Form.Label>
        <Form.Select
          value={formData.genero}
          onChange={(e) => setFormData({ ...formData, genero: e.target.value })}
        >
          <option value="">Seleccione...</option>
          {generos.map((g) => (
            <option key={g._id} value={g._id}>{g.nombre}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Director</Form.Label>
        <Form.Select
          value={formData.director}
          onChange={(e) => setFormData({ ...formData, director: e.target.value })}
        >
          <option value="">Seleccione...</option>
          {directores.map((d) => (
            <option key={d._id} value={d._id}>{d.nombres}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Productora</Form.Label>
        <Form.Select
          value={formData.productora}
          onChange={(e) => setFormData({ ...formData, productora: e.target.value })}
        >
          <option value="">Seleccione...</option>
          {productoras.map((p) => (
            <option key={p._id} value={p._id}>{p.nombre}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Tipo</Form.Label>
        <Form.Select
          value={formData.tipo}
          onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
        >
          <option value="">Seleccione...</option>
          {tipos.map((t) => (
            <option key={t._id} value={t._id}>{t.nombre}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Estado</Form.Label>
        <Form.Select
          value={formData.estado}
          onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
        >
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </Form.Select>
      </Form.Group>

      <div className="d-flex justify-content-end gap-2">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button variant="primary" type="submit" disabled={loading}>
          {loading ? <Spinner size="sm" /> : (media ? 'Actualizar' : 'Crear')}
        </Button>
      </div>
    </Form>
  );
};

export default MediaForm;