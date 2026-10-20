import './style.css'

// Seleccionar elementos del DOM
const taskForm = document.getElementById('taskForm')
const taskList = document.getElementById('taskList')
const submitTaskBtn = document.getElementById('submitTask')
const nameInput = document.getElementById('taskInput')
const descInput = document.getElementById('taskDescription')
const priorityInput = document.getElementById('taskPriority')
const dateInput = document.getElementById('taskDuedate')

let tareas = []
let idTareaEditando = null

// Renderizar la lista
const updateTaskList = () => {
  taskList.innerHTML = ''

  // Ordenar: tareas no completadas primero
  const tareasOrdenadas = [...tareas].sort((a, b) => Number(a.completada) - Number(b.completada))

  tareasOrdenadas.forEach(tarea => {
    const li = document.createElement('li')

    // Checkbox completada
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = tarea.completada
    checkbox.addEventListener('change', () => {
      tarea.completada = checkbox.checked
      updateTaskList()
    })

    // Texto de la tarea
    const infoText = document.createElement('span')
    infoText.textContent = `${tarea.nombre} - ${tarea.descripcion} [${tarea.prioridad.toUpperCase()}] - Finaliza: ${tarea.fechaFin}`
    if (tarea.completada) {
      infoText.style.textDecoration = 'line-through'
      infoText.style.opacity = '0.6'
    }

    // Botón Editar
    const editBtn = document.createElement('button')
    editBtn.textContent = 'Editar'
    editBtn.type = 'button'
    editBtn.disabled = tarea.completada
    editBtn.addEventListener('click', () => {
      nameInput.value = tarea.nombre
      descInput.value = tarea.descripcion
      priorityInput.value = tarea.prioridad
      dateInput.value = tarea.fechaFin

      idTareaEditando = tarea.id
      submitTaskBtn.textContent = 'Guardar cambios'
      nameInput.focus()
    })

    // Botón Eliminar
    const deleteBtn = document.createElement('button')
    deleteBtn.textContent = 'Eliminar'
    deleteBtn.type = 'button'
    deleteBtn.addEventListener('click', () => {
      if (idTareaEditando === tarea.id) {
        idTareaEditando = null
        submitTaskBtn.textContent = 'Añadir tarea'
        taskForm.reset()
      }
      tareas = tareas.filter(t => t.id !== tarea.id)
      updateTaskList()
    })

    li.appendChild(checkbox)
    li.appendChild(infoText)
    li.appendChild(editBtn)
    li.appendChild(deleteBtn)
    taskList.appendChild(li)
  })
}

// Manejo del evento Submit (Crear / Editar)
taskForm.addEventListener('submit', (event) => {
  event.preventDefault()

  const nombre = nameInput.value.trim()
  if (!nombre) {
    alert('El nombre de la tarea no puede estar vacío.')
    return
  }

  if (idTareaEditando !== null) {
    const tareaExistente = tareas.find(t => t.id === idTareaEditando)
    if (tareaExistente) {
      tareaExistente.nombre = nombre
      tareaExistente.descripcion = descInput.value.trim()
      tareaExistente.prioridad = priorityInput.value
      tareaExistente.fechaFin = dateInput.value
    }
    idTareaEditando = null
    submitTaskBtn.textContent = 'Añadir tarea'
  } else {
    tareas.push({
      id: crypto.randomUUID(),
      nombre: nombre,
      descripcion: descInput.value.trim(),
      prioridad: priorityInput.value,
      fechaFin: dateInput.value,
      completada: false
    })
  }

  updateTaskList()
  taskForm.reset()
})