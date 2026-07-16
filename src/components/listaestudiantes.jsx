import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

export default function ListaEstudiantes({ onEvaluar }) {
  const [estudiantes, setEstudiantes] = useState([]);

  useEffect(() => {
    const estudiantesRef = collection(db, 'estudiantes');
    
    const unsubscribe = onSnapshot(estudiantesRef, (snapshot) => {
      const lista = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEstudiantes(lista);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div style={{ marginTop: '40px', width: '100%', maxWidth: '600px' }}>
      <h2>Lista de Estudiantes</h2>
      
      {estudiantes.length === 0 ? (
        <p>Cargando estudiantes o no hay registros aún...</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {estudiantes.map(est => {
            const notaWeb = est.materias?.diseno_web?.nota_final || 0;
            const notaPOO = est.materias?.programacion_oop?.nota_final || 0;
            const notaBD = est.materias?.bases_de_datos?.nota_final || 0;
            
            const promedioGeneral = (notaWeb + notaPOO + notaBD) / 3;
            
            const estaAprobado = promedioGeneral > 12;

            return (
              <li key={est.id} style={{ 
                padding: '15px', 
                margin: '10px 0', 
                backgroundColor: '#f8f9fa',
                border: '1px solid #ddd', 
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <strong style={{ fontSize: '1.1em' }}>{est.nombre}</strong> 
                  <br />
                  <span style={{ color: '#666', fontSize: '0.9em' }}>Matrícula: {est.matricula}</span>
                  
                  <div style={{ 
                    marginTop: '10px', 
                    padding: '8px', 
                    backgroundColor: '#e9ecef', 
                    borderRadius: '4px',
                    fontSize: '0.85em', 
                    color: '#444' 
                  }}>
                    <strong>Notas Finales:</strong><br />
                    <span>🌐 Diseño Web: {notaWeb.toFixed(2)} / 20</span> <br />
                    <span>⚙️ POO: {notaPOO.toFixed(2)} / 20</span> <br />
                    <span>🗄️ Bases de Datos: {notaBD.toFixed(2)} / 20</span>
                  </div>

                  <div style={{ marginTop: '12px' }}>
                    <span style={{ 
                      padding: '5px 10px', 
                      borderRadius: '5px', 
                      color: 'white', 
                      fontWeight: 'bold',
                      fontSize: '0.9em',
                      backgroundColor: estaAprobado ? '#28a745' : '#dc3545' 
                    }}>
                      {estaAprobado ? 'APROBADO' : 'REPROBADO'} - Promedio: {promedioGeneral.toFixed(2)}
                    </span>
                  </div>
                </div>
                
                <button 
                  onClick={() => onEvaluar(est)} 
                  style={{ 
                  padding: '8px 15px', 
                  backgroundColor: '#007bff', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '5px', 
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}>
                  Evaluar
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}