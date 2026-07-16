import { useState } from 'react';
import RegistroEstudiante from './components/registroestudiante';
import ListaEstudiantes from './components/listaestudiantes';
import Evaluacion from './components/evaluacion';

function App() {
  const [estudianteActivo, setEstudianteActivo] = useState(null);

  return (
    <div style={{ 
      fontFamily: 'sans-serif', 
      padding: '40px',
      display: 'flex',             
      flexDirection: 'column',     
      alignItems: 'center'         
    }}>
      <h1>Sistema de Calificaciones</h1>
      
      {!estudianteActivo ? (
        <>
          <RegistroEstudiante />
          <ListaEstudiantes onEvaluar={(estudiante) => setEstudianteActivo(estudiante)} />
        </>
      ) : (
        <Evaluacion 
          estudiante={estudianteActivo} 
          onVolver={() => setEstudianteActivo(null)} 
        />
      )}
      
    </div>
  );
}

export default App;