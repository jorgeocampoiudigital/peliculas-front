import React from 'react';
import { Button } from 'react-bootstrap';

const ProductoraItem = ({ productora, onEdit, onDelete }) => {
  return (
    <tr>
      <td>{productora.nombre}</td>
      <td>{productora.slogan}</td>
      <td>{productora.descripcion}</td>
      <td>
        <span className={`badge ${productora.estado === 'Activo' ? 'bg-success' : 'bg-secondary'}`}>
          {productora.estado}
        </span>
      </td>
      <td>
        <i type="button" className="btn btn-sm bi bi-pencil-square me-2"
          onClick={() => onEdit(productora)}
        ></i>
        <i type="button" className="btn text-danger btn-sm bi bi-trash"
          onClick={() => onDelete(productora._id)}
        ></i>
      </td>
    </tr>
  );
};

export default ProductoraItem;