import './style.css'


const taskForm = document.getElementById('taskForm')
const taskList = document.getElementById('taskList')
const submitTaskBtn = document.getElementById('submitTask')


const nameInput = document.getElementById('taskInput')
const descInput = document.getElementById('taskDescription')
const priorityInput = document.getElementById('taskPriority')
const dateInput = document.getElementById('taskDuedate')


const tareas = []
let idTareaEditando = null

const updateTaskList = () => {
  taskList.innerHTML = ''

  tareas.forEach(tarea => {
    const li = document.createElement('li')
    
    const infoText = document.createElement('span')
    infoText.textContent = `${tarea.nombre} - ${tarea.descripcion} [${tarea.prioridad.toUpperCase()}] - Finaliza: ${tarea.fechaFin} `
    
    const editBtn = document.createElement('button')
    editBtn.textContent = 'Editar'
    editBtn.type = 'button'

    editBtn.addEventListener('click', () => {
      nameInput.value = tarea.nombre
      descInput.value = tarea.descripcion
      priorityInput.value = tarea.prioridad
      dateInput.value = tarea.fechaFin

      idTareaEditando = tarea.id
      submitTaskBtn.textContent = 'Guardar cambios'
      nameInput.focus()
    })

    li.appendChild(infoText)
    li.appendChild(editBtn)
    taskList.appendChild(li)
  })
}

// Un solo evento submit para Añadir/Guardar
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
      fechaFin: dateInput.value
    })
  }

  updateTaskList()
  taskForm.reset()
})
