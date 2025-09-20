import React from 'react';

const GeneroItem = ({ genero, onEdit, onDelete }) => {
  return (
    <tr>
      <td>{genero.nombre}</td>
      <td>{genero.descripcion}</td>
      <td>
        <span className={`badge ${genero.estado === 'Activo' ? 'bg-success' : 'bg-secondary'}`}>
          {genero.estado}
        </span>
      </td>
      <td>
        <i type="button" className="btn btn-sm bi bi-pencil-square me-2"
          onClick={() => onEdit(genero)}
        ></i>
        <i type="button" className="btn text-danger btn-sm bi bi-trash"
          onClick={() => onDelete(genero._id)}
        ></i>
      </td>
    </tr>
  );
};

export default GeneroItem;