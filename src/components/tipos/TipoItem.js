const TipoItem = ({ tipo, onEdit, onDelete }) => {
  return (
    <tr>
      <td>{tipo.nombre}</td>
      <td>{tipo.descripcion}</td>
      <td>
        <span className={`badge ${tipo.estado === 'Activo' ? 'bg-success' : 'bg-secondary'}`}>
          {tipo.estado}
        </span>
      </td>
      <td>
        <i type="button" className="btn btn-sm bi bi-pencil-square me-2"
          onClick={() => onEdit(tipo)}
        ></i>
        <i type="button" className="btn text-danger btn-sm bi bi-trash"
          onClick={() => onDelete(tipo._id)}
        ></i>
      </td>
    </tr>
  );
};

export default TipoItem;