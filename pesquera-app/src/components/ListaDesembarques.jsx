import { useState, useEffect } from 'react';
import FilaDesembarque from './FilaDesembarque';

function ListaDesembarques({ desembarques }) {
  const [filtro, setFiltro] = useState('');
  
  // R4: Persistencia con Local Storage
  const [prioritarios, setPrioritarios] = useState(() => {
    const guardados = localStorage.getItem('lotesPrioritarios');
    return guardados ? JSON.parse(guardados) : [];
  });

  useEffect(() => {
    localStorage.setItem('lotesPrioritarios', JSON.stringify(prioritarios));
  }, [prioritarios]);

  const togglePrioritario = (id) => {
    setPrioritarios(prev => 
      prev.includes(id) ? prev.filter(pId => pId !== id) : [...prev, id]
    );
  };

  // R5 y R6: Filtro y validación de entrada (saneamiento)
  const manejarFiltro = (e) => {
    const textoIngresado = e.target.value;
    const textoSaneado = textoIngresado.replace(/[^a-zA-Z0-9 ]/g, ""); // Elimina caracteres extraños
    setFiltro(textoSaneado);
  };

  const lotesFiltrados = desembarques.filter(lote => 
    lote.especie.toLowerCase().includes(filtro.toLowerCase()) ||
    lote.estado.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div>
      <div className="filtros">
        <label htmlFor="busqueda">Filtrar por especie o estado: </label>
        <input 
          id="busqueda"
          type="text" 
          value={filtro} 
          onChange={manejarFiltro} 
          placeholder="Ej: Jurel, procesado..." 
        />
      </div>

      <table className="tabla-desembarques">
        <thead>
          <tr>
            <th>ID</th>
            <th>Embarcación</th>
            <th>Especie</th>
            <th>Kilos</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {lotesFiltrados.map((lote) => (
            <FilaDesembarque 
              key={lote.id} 
              lote={lote} 
              esPrioritario={prioritarios.includes(lote.id)}
              onTogglePrioridad={togglePrioritario}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListaDesembarques;