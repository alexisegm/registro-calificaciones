import { useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function Evaluacion({ estudiante, onVolver }) {
  // Estados para Diseño Web
  const [html, setHtml] = useState(0);
  const [css, setCss] = useState(0);
  const [javascript, setJavascript] = useState(0);
  const [frameworks, setFrameworks] = useState(0);

  // Estados para Programación OOP
  const [clases, setClases] = useState(0);
  const [herencia, setHerencia] = useState(0);
  const [polimorfismo, setPolimorfismo] = useState(0);

  // Estados para Bases de Datos
  const [modelado, setModelado] = useState(0);
  const [consultas, setConsultas] = useState(0);
  const [optimizacion, setOptimizacion] = useState(0);

  const [mensaje, setMensaje] = useState('');

  // Función unificada para guardar cualquier materia
  const guardarNotas = async (e, materia) => {
    e.preventDefault();
    let notaFinal = 0;
    let camposActualizar = {};

    // Evaluamos qué materia se está enviando y calculamos con base a 20 puntos
    if (materia === 'web') {
      notaFinal = (Number(html) * 0.20) + (Number(css) * 0.30) + (Number(javascript) * 0.30) + (Number(frameworks) * 0.20);
      camposActualizar = {
        "materias.diseno_web.html": Number(html),
        "materias.diseno_web.css": Number(css),
        "materias.diseno_web.javascript": Number(javascript),
        "materias.diseno_web.frameworks": Number(frameworks),
        "materias.diseno_web.nota_final": notaFinal
      };
    } else if (materia === 'oop') {
      notaFinal = (Number(clases) * 0.30) + (Number(herencia) * 0.35) + (Number(polimorfismo) * 0.35);
      camposActualizar = {
        "materias.programacion_oop.clases_objetos": Number(clases),
        "materias.programacion_oop.herencia": Number(herencia),
        "materias.programacion_oop.polimorfismo": Number(polimorfismo),
        "materias.programacion_oop.nota_final": notaFinal
      };
    } else if (materia === 'bd') {
      notaFinal = (Number(modelado) * 0.40) + (Number(consultas) * 0.40) + (Number(optimizacion) * 0.20);
      camposActualizar = {
        "materias.bases_de_datos.modelado": Number(modelado),
        "materias.bases_de_datos.consultas": Number(consultas),
        "materias.bases_de_datos.optimizacion": Number(optimizacion),
        "materias.bases_de_datos.nota_final": notaFinal
      };
    }

    try {
      const estudianteRef = doc(db, 'estudiantes', estudiante.id);
      await updateDoc(estudianteRef, camposActualizar);
      setMensaje(`¡Notas guardadas! Promedio de la materia: ${notaFinal.toFixed(2)} / 20`);
    } catch (error) {
      console.error("Error al actualizar: ", error);
      setMensaje("Hubo un error al guardar las notas.");
    }
  };

  return (
    <div style={{ marginTop: '20px', padding: '20px', border: '2px solid #007bff', borderRadius: '8px', maxWidth: '500px', width: '100%' }}>
      <h3>Evaluando a: <span style={{ color: '#007bff' }}>{estudiante.nombre}</span></h3>
      <button onClick={onVolver} style={{ marginBottom: '20px', padding: '8px', cursor: 'pointer' }}>← Volver a la lista</button>

      {/* --- FORMULARIO DISEÑO WEB --- */}
      <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
        <h4>Diseño Web</h4>
        <form onSubmit={(e) => guardarNotas(e, 'web')} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label>HTML (20%): <input type="number" min="0" max="20" value={html} onChange={e => setHtml(e.target.value)} style={{ width: '60px' }}/></label>
          <label>CSS (30%): <input type="number" min="0" max="20" value={css} onChange={e => setCss(e.target.value)} style={{ width: '60px' }}/></label>
          <label>JS (30%): <input type="number" min="0" max="20" value={javascript} onChange={e => setJavascript(e.target.value)} style={{ width: '60px' }}/></label>
          <label>Frameworks (20%): <input type="number" min="0" max="20" value={frameworks} onChange={e => setFrameworks(e.target.value)} style={{ width: '60px' }}/></label>
          <button type="submit" style={{ padding: '8px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px' }}>Guardar D. Web</button>
        </form>
      </div>

      {/* --- FORMULARIO POO --- */}
      <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
        <h4>Programación POO</h4>
        <form onSubmit={(e) => guardarNotas(e, 'oop')} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label>Clases (30%): <input type="number" min="0" max="20" value={clases} onChange={e => setClases(e.target.value)} style={{ width: '60px' }}/></label>
          <label>Herencia (35%): <input type="number" min="0" max="20" value={herencia} onChange={e => setHerencia(e.target.value)} style={{ width: '60px' }}/></label>
          <label>Polimorfismo (35%): <input type="number" min="0" max="20" value={polimorfismo} onChange={e => setPolimorfismo(e.target.value)} style={{ width: '60px' }}/></label>
          <button type="submit" style={{ padding: '8px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px' }}>Guardar POO</button>
        </form>
      </div>

      {/* --- FORMULARIO BASES DE DATOS --- */}
      <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '5px' }}>
        <h4>Bases de Datos</h4>
        <form onSubmit={(e) => guardarNotas(e, 'bd')} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label>Modelado (40%): <input type="number" min="0" max="20" value={modelado} onChange={e => setModelado(e.target.value)} style={{ width: '60px' }}/></label>
          <label>Consultas (40%): <input type="number" min="0" max="20" value={consultas} onChange={e => setConsultas(e.target.value)} style={{ width: '60px' }}/></label>
          <label>Optimización (20%): <input type="number" min="0" max="20" value={optimizacion} onChange={e => setOptimizacion(e.target.value)} style={{ width: '60px' }}/></label>
          <button type="submit" style={{ padding: '8px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px' }}>Guardar BD</button>
        </form>
      </div>

      {mensaje && <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#007bff', textAlign: 'center' }}>{mensaje}</p>}
    </div>
  );
}