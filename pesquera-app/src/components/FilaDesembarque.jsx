function FilaDesembarque({ lote, esPrioritario, onTogglePrioridad }) {
  return (
    <tr className={esPrioritario ? 'fila-prioritaria' : ''}>
      <td>{lote.id}</td>
      <td>{lote.embarcacion}</td>
      <td>{lote.especie}</td>
      <td>{lote.kilos} kg</td>
      <td>{lote.fecha}</td>
      <td>
        <span className={`badge ${lote.estado}`}>
          {lote.estado}
        </span>
      </td>
      <td>
        <button type="button" onClick={() => onTogglePrioridad(lote.id)}>
          {esPrioritario ? 'Desmarcar' : 'Marcar Urgente'}
        </button>
      </td>
    </tr>
  );
}

export default FilaDesembarque;