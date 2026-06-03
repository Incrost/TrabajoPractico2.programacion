
const BASE_URL = "http://localhost:3000/tasks";

const inputTarea = document.getElementById("inputTarea");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");

// se guarda todas las tareas acá 
let todasLasTareas = [];

btnAgregar.addEventListener("click", agregarTarea);


// obtener y mostrar tareass (get)

async function obtenerTareas() {
    try {
        const response = await axios.get(BASE_URL);
        todasLasTareas = response.data; // se guarda todas en la variable global :)
        mostrarTareas(todasLasTareas);  // mostramos todas por defecto
    } catch (error) {
        console.log("Error al obtener tareas: " + error);
    }
}

// función q solo se encarga de dibujar las tareas en el html
function mostrarTareas(tareas) {
    listaTareas.innerHTML = "";

    tareas.forEach(tarea => {
        listaTareas.innerHTML += `
        <li class="list-group-item d-flex justify-content-between align-items-center">

        <div class="d-flex align-items-center gap-2">

        <input
        type="checkbox"
        ${tarea.completed ? "checked" : ""}
        onclick="completarTarea('${tarea.id}', ${tarea.completed})"
        >

        <span style="${tarea.completed ? "text-decoration: line-through; color: gray;" : ""}">
        ${tarea.title}
        </span>

        </div>

        <div class="d-flex gap-2">

        <button
        onclick="editarTarea('${tarea.id}', '${tarea.title}')"
        class="btn btn-warning btn-sm">
        Editar
        </button>

        <button
        onclick="eliminarTarea('${tarea.id}')"
        class="btn btn-danger btn-sm">
        Eliminar
        </button>

        </div>

        </li>
        `;
    });
}


// filtrar tareass !!

function filtrar(tipo) {
    if (tipo === "todas") {
        mostrarTareas(todasLasTareas);
    } else if (tipo === "completadas") {
        // filter devuelve solo las tareas donde completed es true
        const completadas = todasLasTareas.filter(tarea => tarea.completed === true);
        mostrarTareas(completadas);
    } else if (tipo === "pendientes") {
        // filter devuelve solo las tareas donde completed es false
        const pendientes = todasLasTareas.filter(tarea => tarea.completed === false);
        mostrarTareas(pendientes);
    }
}


// agregar tarea - post

async function agregarTarea() {
    try {
        const titulo = inputTarea.value;

        const tarea = {
            title: titulo,
            completed: false
        };

        await axios.post(BASE_URL, tarea);
        inputTarea.value = "";
        obtenerTareas();
    } catch (error) {
        console.log("Error al agregar tarea: " + error);
    }
}


// completar tarea - path

async function completarTarea(id, completadaActual) {
    try {
        await axios.patch(`${BASE_URL}/${id}`, {
            completed: !completadaActual  // invierte el valor
        });
        obtenerTareas();
    } catch (error) {
        console.log("Error al completar tarea: " + error);
    }
}



// editar tarea - put

async function editarTarea(id, tituloActual) {
    const nuevoTitulo = prompt("Edita tu tarea:", tituloActual);
    // no se realiza nada si el usuario ha cancelado o no colocó nd
    if (nuevoTitulo === null || nuevoTitulo === "") return;

    try {
        await axios.put(`${BASE_URL}/${id}`, {
        title: nuevoTitulo,
        completed: todasLasTareas.find(t => t.id === id).completed
        });
        obtenerTareas();
    } catch (error) {
        console.log("Error al editar tarea: " + error);
    }
}

// eliminar tarea - !! - delete
async function eliminarTarea(id) {
    try {
        await axios.delete(BASE_URL + "/" + id);
        obtenerTareas();
    } catch (error) {
        console.log("Error al eliminar tarea: " + error);
    }
}

obtenerTareas();
