const functions = require("firebase-functions");
const admin = require("firebase-admin");

// Inicializamos el acceso de administrador para poder editar la base de datos
admin.initializeApp();

// Creamos la función que "escuchará" actualizaciones en la colección "estudiantes"
exports.calcularPromedios = functions.firestore
  .document("estudiantes/{estudianteId}")
  .onUpdate(async (change, context) => {
    
    // Obtenemos los datos antes y después de la edición
    const valoresNuevos = change.after.data();
    const materias = valoresNuevos.materias;

    // Si el documento no tiene la estructura de materias, detenemos la función
    if (!materias) return null;

    // Aquí guardaremos solo los campos que necesiten ser actualizados
    let actualizaciones = {};

    // --- 1. LÓGICA PARA DISEÑO WEB ---
    if (materias.diseno_web) {
        const dw = materias.diseno_web;
        // Calculamos usando los porcentajes definidos
        const notaFinalDW = (dw.html * 0.20) + (dw.css * 0.30) + (dw.javascript * 0.30) + (dw.frameworks * 0.20);
        
        // Verificamos si la nota final es diferente a la que ya está guardada
        if (dw.nota_final !== notaFinalDW) {
            actualizaciones["materias.diseno_web.nota_final"] = notaFinalDW;
        }
    }

    // --- 2. LÓGICA PARA PROGRAMACIÓN OOP ---
    if (materias.programacion_oop) {
        const oop = materias.programacion_oop;
        const notaFinalOOP = (oop.clases_objetos * 0.30) + (oop.herencia * 0.35) + (oop.polimorfismo * 0.35);
        
        if (oop.nota_final !== notaFinalOOP) {
            actualizaciones["materias.programacion_oop.nota_final"] = notaFinalOOP;
        }
    }

    // --- 3. LÓGICA PARA BASES DE DATOS ---
    if (materias.bases_de_datos) {
        const bd = materias.bases_de_datos;
        const notaFinalBD = (bd.modelado * 0.40) + (bd.consultas * 0.40) + (bd.optimizacion * 0.20);
        
        if (bd.nota_final !== notaFinalBD) {
            actualizaciones["materias.bases_de_datos.nota_final"] = notaFinalBD;
        }
    }

    // Finalmente, si hay alguna nota nueva que guardar, actualizamos el documento
    if (Object.keys(actualizaciones).length > 0) {
        return change.after.ref.update(actualizaciones);
    }

    // Si no hubo cambios que guardar, terminamos la ejecución
    return null;
  });