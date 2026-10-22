// exportamos la función para poder usarla en el main.js
export function initTareas() {
  // Seleccionar elementos del DOM
  const taskForm = document.getElementById('taskForm')
  const taskList = document.getElementById('taskList')
  const submitTaskBtn = document.getElementById('submitTask')
  const nameInput = document.getElementById('taskInput')
  const descInput = document.getElementById('taskDescription')
  const priorityInput = document.getElementById('taskPriority')
  const dateInput = document.getElementById('taskDuedate')

  // Cargar tareas desde localStorage al iniciar
  let tareas = JSON.parse(localStorage.getItem('tareas')) || []
  let idTareaEditando = null

  // Guardar en localStorage
  const saveToLocalStorage = () => {
    localStorage.setItem('tareas', JSON.stringify(tareas))
  }
  
  //establece el min de la fecha
  const setMinDate = () => {
    const hoy = new Date()
    const year = hoy.getFullYear()
    const month = String(hoy.getMonth() + 1).padStart(2, '0')//para formatear la fecha en dd/mm/aaaa
    const day = String(hoy.getDate()).padStart(2, '0')
    
    // Establece el atributo 'min' del input a la fecha de hoy
    dateInput.min = `${year}-${month}-${day}`
  }
  setMinDate()
  
  // Crear el nodo
  const createTaskNode = (tarea) => {
    const li = document.createElement('li')
    li.dataset.id = tarea.id
    li.classList.add(`priority-${tarea.prioridad.toLowerCase()}`)
    
    // Checkbox completada
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = tarea.completada
    checkbox.addEventListener('change', () => {
      tarea.completada = checkbox.checked
      updateTaskNode(tarea)
      saveToLocalStorage()
    })

    // Texto de la tarea
    const infoText = document.createElement('span')
    infoText.className = 'task-info'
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
      nameInput.focus()//esto hace que el input se seleccione al editar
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
      li.remove()
      saveToLocalStorage()
    })

    li.appendChild(checkbox)
    li.appendChild(infoText)
    li.appendChild(editBtn)
    li.appendChild(deleteBtn)

    return li
  }

  // Actualizar un solo nodo
  const updateTaskNode = (tarea) => {
    const li = taskList.querySelector(`[data-id="${tarea.id}"]`)
    if (!li) return
    li.className = '' // Limpia clases previas
    li.classList.add(`priority-${tarea.prioridad}`)

    const infoText = li.querySelector('.task-info')
    if (infoText) {
      infoText.textContent = `${tarea.nombre} - ${tarea.descripcion} [${tarea.prioridad.toUpperCase()}] - Finaliza: ${tarea.fechaFin}`
      if (tarea.completada) {
        infoText.style.textDecoration = 'line-through'
        infoText.style.opacity = '0.6'
      } else {
        infoText.style.textDecoration = 'none'
        infoText.style.opacity = '1'
      }
    }

    const editBtn = li.querySelectorAll('button')[0]// esto devuelve el primer boton
    if (editBtn) {
      editBtn.disabled = tarea.completada
    }
  }

  // Cargar tareas guardadas al refrescar
  const loadInitialTasks = () => {
    tareas.forEach(tarea => {
      const liNode = createTaskNode(tarea)
      taskList.appendChild(liNode)
    })
  }
  loadInitialTasks()

  // Evento Submit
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

        updateTaskNode(tareaExistente)
        saveToLocalStorage()
      }
      idTareaEditando = null
      submitTaskBtn.textContent = 'Añadir tarea'
    } else {
      const nuevaTarea = {
        id: crypto.randomUUID(),
        nombre: nombre,
        descripcion: descInput.value.trim(),
        prioridad: priorityInput.value,
        fechaFin: dateInput.value,
        completada: false
      }

      tareas.push(nuevaTarea)
      const liNode = createTaskNode(nuevaTarea)
      taskList.appendChild(liNode)
      saveToLocalStorage()
    }

    taskForm.reset()
    priorityInput.value = 'media' // Prioridad por defecto
  })
}