import React from 'react';

const DirectorItem = ({ director, onEdit, onDelete }) => {
  return (
    <tr>
      <td>{director.nombres}</td>
      <td>
        <span className={`badge ${director.estado === 'Activo' ? 'bg-success' : 'bg-secondary'}`}>
          {director.estado}
        </span>
      </td>
      <td>
        <i type="button" className="btn btn-sm bi bi-pencil-square me-2"
          onClick={() => onEdit(director)}
        ></i>
        <i type="button" className="btn text-danger btn-sm bi bi-trash"
          onClick={() => onDelete(director._id)}
        ></i>
      </td>
    </tr>
  );
};

export default DirectorItem;