import React from 'react';

const MediaItem = ({ media, onEdit, onDelete }) => {
  return (
    <tr>
      <td>{media.serial}</td>
      <td>{media.titulo}</td>
      <td>{media.anioEstreno}</td>
      <td>{media.genero?.nombre}</td>
      <td>{media.tipo?.nombre}</td>
      <td>
        <span className={`badge ${media.estado === 'Activo' ? 'bg-success' : 'bg-secondary'}`}>
          {media.estado}
        </span>
      </td>
      <td>
        <i type="button" className="btn btn-sm bi bi-pencil-square me-2"
          onClick={() => onEdit(media)}
        ></i>
        <i type="button" className="btn text-danger btn-sm bi bi-trash"
          onClick={() => onDelete(media._id)}
        ></i>
      </td>
    </tr>
  );
};

export default MediaItem;
