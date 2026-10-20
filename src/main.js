import './style.css'

//Vincular form y lista de tareas
const taskForm = document.getElementById('taskForm')
const taskList = document.getElementById('taskList')

//Capturar inputs
const nameInput = document.getElementById('taskInput')
const descInput = document.getElementById('taskDescription')
const priorityInput = document.getElementById('taskPriority')
const dateInput = document.getElementById('taskDuedate')

// Array de tareas
const tareas = []

taskForm.addEventListener('submit', (event) => {
  event.preventDefault()
  
  const nombre = nameInput.value.trim() //eliminar espacios en blanco

  if (!nombre) {
    console.log('La tarea no se ha añadido por estar vacía')
    return;
  }

  // Creamos la tarea 
  const nuevaTarea = {
    id: crypto.randomUUID(),
    nombre: nombre,
    descripcion: descInput.value.trim(),
    prioridad: priorityInput.value,
    fechaFin: dateInput.value
  }

  tareas.push(nuevaTarea)
  console.log("Array de tareas actual:", tareas) 
  
  const li = document.createElement('li')
  
  li.textContent = `${nuevaTarea.nombre} [${nuevaTarea.prioridad.toUpperCase()}] - Finaliza: ${nuevaTarea.fechaFin}`
  
  taskList.appendChild(li)//mostrar en la lista de html

  taskForm.reset() //limpiar formulario
})