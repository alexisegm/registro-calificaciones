import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase'; // Importamos la conexión que creaste

export default function RegistroEstudiante() {
  // Estados de React para guardar lo que el usuario escribe en los inputs
  const [nombre, setNombre] = useState('');
  const [matricula, setMatricula] = useState('');
  const [mensaje, setMensaje] = useState('');

  // Función que se ejecuta al enviar el formulario
  const guardarEstudiante = async (e) => {
    e.preventDefault(); // Evita que la página recargue al enviar el formulario

    try {
      // Indicamos a qué colección de la base de datos vamos a guardar
      const estudiantesRef = collection(db, 'estudiantes');

      // addDoc crea un nuevo documento automáticamente con un ID único
      await addDoc(estudiantesRef, {
        nombre: nombre,
        matricula: matricula,
        // Inicializamos las materias sin notas para evaluarlas después
        materias: {
          diseno_web: { html: 0, css: 0, javascript: 0, frameworks: 0, nota_final: 0 },
          programacion_oop: { clases_objetos: 0, herencia: 0, polimorfismo: 0, nota_final: 0 },
          bases_de_datos: { modelado: 0, consultas: 0, optimizacion: 0, nota_final: 0 }
        }
      });

      // Limpiamos el formulario y mostramos éxito
      setNombre('');
      setMatricula('');
      setMensaje('¡Estudiante registrado con éxito!');
      
    } catch (error) {
      console.error("Error al guardar: ", error);
      setMensaje('Hubo un error al registrar el estudiante.');
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', maxWidth: '400px' }}>
      <h2>Registrar Nuevo Estudiante</h2>
      
      <form onSubmit={guardarEstudiante} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Nombre del estudiante" 
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        
        <input 
          type="text" 
          placeholder="Matrícula (Ej: 2026-001)" 
          value={matricula}
          onChange={(e) => setMatricula(e.target.value)}
          required
        />
        
        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}>
          Guardar Estudiante
        </button>
      </form>

      {/* Mensaje de confirmación o error */}
      {mensaje && <p style={{ marginTop: '15px', fontWeight: 'bold' }}>{mensaje}</p>}
    </div>
  );
}