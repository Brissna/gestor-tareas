const prompt = require('prompt-sync')();

const tareas = [];
const completadas = [];

let tarea, completada;

/**
 * Muestra el menú principal y devuelve la opción elegida por el usuario.
 * @returns {string} Opción seleccionada del menú.
 */
const mostrarMenu = () => {
    console.log('\nSelecciona una opción:');
    console.log('1. Agregar tarea');
    console.log('2. Mostrar tareas');
    console.log('3. Marcar como completada');
    console.log('4. Elimintar tarea');
    console.log('5. Mostrar estadísticas');
    console.log('6. Salir');
    console.log('7. Tareas pendientes');

    return prompt('Opción: ');
}

/**
 * Agrega una tarea a la lista si no está duplicada.
 * @param {string} tarea Texto de la tarea a agregar.
 * @returns {string} Mensaje con el resultado de la operación.
 */
const agregarTarea = (tarea) => {
    if (!tarea) return ('Falta información.');

    if (tareas.includes(tarea)) {
        return ('La tarea ya existe dentro de la lista.');
    } else {
        tareas.push(tarea);
        completadas.push(false);
        return ('¡Nueva tarea ha sido agregada!');
    }
}

const mostrarLista = () => {
    if (tareas.length === 0) return ('La lista se encuentra vacía.');

    let listado = '=== Listado de tareas ===\n';

    tareas.forEach((tarea, index) => {
        let estado = completadas[index] ? 'Completada' : 'Pendiente';
        let linea = `${index + 1}. ${tarea} - ${estado}`;
        listado += linea + '\n';
    })

    return (listado);
}

/**
 * Genera la lista de tareas pendientes usando métodos avanzados de arrays.
 * @returns {string} Texto con las tareas pendientes o un mensaje si no hay ninguna.
 */
function mostrarTareasPendientes() {
    const resultat = tareas
        .filter((_, index) => !completadas[index])
        .map((tasca, index) => `${index + 1}. ${tasca}`)
        .join(`\n`);

    if (!resultat) return `No hi ha tasques pendents`;

    return `=== Tareas pendientes ===\n${resultat}`;
}

/**
 * Marca una tarea como completada según su identificador.
 * @param {number|string} id Índice de la tarea a completar.
 * @returns {string} Mensaje con el resultado de la operación.
 */
const marcarCompletada = (id) => {
    if (!id || isNaN(id) || id > tareas.length || id <= 0) 
        return ('Valor inválido');

    id = Number(id);
    completadas[id - 1] = true;
    return ('Tarea completada con éxito!');
}

/**
 * Elimina una tarea de la lista según su identificador.
 * @param {number|string} id Índice de la tarea a eliminar.
 * @returns {string} Mensaje con el resultado de la operación.
 */
const eliminarTarea = (id) => {
    if (!id || isNaN(id) || id > tareas.length || id <= 0) 
        return ('Valor inválido');

    id = Number(id);
    tareas.splice(id - 1, 1);
    completadas.splice(id - 1, 1);

    return ('Tarea eliminada con éxito!');
}

/**
 * Calcula y muestra estadísticas de las tareas.
 * @returns {string} Texto con el total, completadas y pendientes.
 */
const mostrarEstadisticas = () => {
    if (tareas.length === 0) {
        console.log('\nLa lista se encuentra vacía.');
    } else {
        const tareasCompletadas = completadas.filter(tareaCompletada => tareaCompletada);

        console.log('\nTotal de tareas: ' + tareas.length);
        console.log('Completadas: ' + tareasCompletadas.length);
        console.log('Pendientes: ' + (tareas.length - tareasCompletadas.length));
    }
}

/**
 * Ejecuta el ciclo principal de la aplicación y procesa las opciones del usuario.
 * @returns {boolean|void} Retorna false cuando el usuario decide salir.
 */
const main = () => {
    let opcion, resultado;

    while (true) {
        opcion = mostrarMenu();
        console.log('');

        switch(opcion) {
            case '1':
                tarea = prompt('Introduce una tarea que deseas agregar a la lista: ')?.trim().toLowerCase();
                resultado = agregarTarea(tarea);
                console.log(resultado);
                break;
            case '2':
                resultado = mostrarLista();
                console.log(resultado);
                break;
            case '3':
                if (tareas.length === 0) {
                    console.log('El listado está vacío!');
                    break;
                }
                console.log(mostrarLista());
                let idTarea = prompt('Marcar como completada la tarea número: ')?.trim();
                resultado = marcarCompletada(idTarea);
                console.log(resultado);
                break;
            case '4':
                if (tareas.length === 0) {
                    console.log('El listado está vacío!');
                    break;
                }
                console.log(mostrarLista());
                let idEliminar = prompt('Eliminar la tarea número: ')?.trim();
                resultado = eliminarTarea(idEliminar);
                console.log(resultado);
                break;
            case '5':
                mostrarEstadisticas();
                break;
            case '6':
                console.log('¡Hasta luego!');
                return false;
            case '7':
                resultado = mostrarTareasPendientes();
                console.log(resultado);
                break;
            default:
                console.log('Opción no contemplada');
        }
    }
}

main();