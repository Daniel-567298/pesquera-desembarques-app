import { useState, useEffect } from 'react';
import ListaDesembarques from './components/ListaDesembarques';
import './App.css';

function App() {
  const [desembarques, setDesembarques] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // R3: Consumo de la API con async/await y manejo de errores
    const fetchData = async () => {
      try {
        const response = await fetch(import.meta.env.VITE_API_URL);
        if (!response.ok) {
          throw new Error('Error en la conexión con el servidor de la pesquera');
        }
        const data = await response.json();
        setDesembarques(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container">
      <h1>Panel de Control - Pesquera Talcahuano Sur SpA</h1>
      
      {/* Manejo del estado de error y carga */}
      {error && <p className="error-message">Error: {error}</p>}
      
      {loading ? (
        <p>Cargando registros de desembarque desde el servidor...</p>
      ) : (
        <ListaDesembarques desembarques={desembarques} />
      )}
    </div>
  );
}

export default App;