import { renderSelectCategorias, inicializarEventosCategorias, renderCategoriasWidget } from './categorias.js'

export function initTareas() {
  // elementos del modal completo
  const taskForm = document.getElementById('taskForm')
  const taskList = document.getElementById('taskList')
  const submitTaskBtn = document.getElementById('submitTask')
  const nameInput = document.getElementById('taskInput')
  const descInput = document.getElementById('taskDescription')
  const categoryInput = document.getElementById('taskCategory') 
  const priorityInput = document.getElementById('taskPriority')
  const dateInput = document.getElementById('taskDuedate')

  // elementos del formulario rápido
  const quickTaskForm = document.getElementById('quickTaskForm')
  const quickTaskInput = document.getElementById('quickTaskInput')
  const quickTaskDuedate = document.getElementById('quickTaskDuedate')

  // elementos del modal
  const modalTarea = document.getElementById('modalTarea')
  const btnHeaderTarea = document.getElementById('btnHeaderTarea')
  const btnCancelarTarea = document.getElementById('btnCancelarTarea')

  let tareas = JSON.parse(localStorage.getItem('tareas')) || []
  let idTareaEditando = null

  const saveToLocalStorage = () => {
    localStorage.setItem('tareas', JSON.stringify(tareas))
    renderCategoriasWidget(tareas) 
  }
  
  const setMinDate = () => {
    const hoy = new Date()
    const year = hoy.getFullYear()
    const month = String(hoy.getMonth() + 1).padStart(2, '0')
    const day = String(hoy.getDate()).padStart(2, '0')
    const minDate = `${year}-${month}-${day}`
    
    dateInput.min = minDate
    if(quickTaskDuedate) quickTaskDuedate.min = minDate
  }
  setMinDate()

  renderSelectCategorias()
  inicializarEventosCategorias(() => {
    renderCategoriasWidget(tareas)
  })

  // abrir modal
  btnHeaderTarea.addEventListener('click', () => {
    modalTarea.showModal()
  })

  // cerrar modal y limpiar
  btnCancelarTarea.addEventListener('click', () => {
    modalTarea.close()
    taskForm.reset()
    idTareaEditando = null
    submitTaskBtn.textContent = 'Guardar'
  })
  
  const createTaskNode = (tarea) => {
    const li = document.createElement('li')
    li.dataset.id = tarea.id
    li.classList.add(`priority-${tarea.prioridad.toLowerCase()}`)
    
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = tarea.completada
    checkbox.addEventListener('change', () => {
      tarea.completada = checkbox.checked
      updateTaskNode(tarea)
      saveToLocalStorage()
    })

    const infoText = document.createElement('span')
    infoText.className = 'task-info'
    infoText.textContent = `${tarea.nombre} - ${tarea.descripcion} [${tarea.categoria || 'Otros'}] [${tarea.prioridad.toUpperCase()}] - Finaliza: ${tarea.fechaFin}`
    if (tarea.completada) {
      infoText.style.textDecoration = 'line-through'
      infoText.style.opacity = '0.6'
    }

    const editBtn = document.createElement('button')
    editBtn.textContent = 'Editar'
    editBtn.type = 'button'
    editBtn.disabled = tarea.completada
    editBtn.addEventListener('click', () => {
      nameInput.value = tarea.nombre
      descInput.value = tarea.descripcion
      categoryInput.value = tarea.categoria || 'Otros'
      priorityInput.value = tarea.prioridad
      dateInput.value = tarea.fechaFin

      idTareaEditando = tarea.id
      submitTaskBtn.textContent = 'Guardar cambios'
      modalTarea.showModal() // abrimos el modal al editar
    })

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

  const updateTaskNode = (tarea) => {
    const li = taskList.querySelector(`[data-id="${tarea.id}"]`)
    if (!li) return
    li.className = ''
    li.classList.add(`priority-${tarea.prioridad}`)

    const infoText = li.querySelector('.task-info')
    if (infoText) {
      infoText.textContent = `${tarea.nombre} - ${tarea.descripcion} [${tarea.categoria || 'Otros'}] [${tarea.prioridad.toUpperCase()}] - Finaliza: ${tarea.fechaFin}`
      if (tarea.completada) {
        infoText.style.textDecoration = 'line-through'
        infoText.style.opacity = '0.6'
      } else {
        infoText.style.textDecoration = 'none'
        infoText.style.opacity = '1'
      }
    }

    const editBtn = li.querySelectorAll('button')[0]
    if (editBtn) {
      editBtn.disabled = tarea.completada
    }
  }

  const loadInitialTasks = () => {
    tareas.forEach(tarea => {
      const liNode = createTaskNode(tarea)
      taskList.appendChild(liNode)
    })
    renderCategoriasWidget(tareas) 
  }
  loadInitialTasks()

  // evento submit del formulario rápido
  if (quickTaskForm) {
    quickTaskForm.addEventListener('submit', (event) => {
      event.preventDefault()
      
      const nuevaTarea = {
        id: crypto.randomUUID(),
        nombre: quickTaskInput.value.trim(),
        descripcion: '', // vacío por defecto
        categoria: 'Otros', // por defecto
        prioridad: 'media', // por defecto
        fechaFin: quickTaskDuedate.value,
        completada: false
      }

      tareas.push(nuevaTarea)
      const liNode = createTaskNode(nuevaTarea)
      taskList.appendChild(liNode)
      saveToLocalStorage()
      quickTaskForm.reset()
    })
  }

  // evento submit del modal completo
  taskForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const nombre = nameInput.value.trim()
    
    if (idTareaEditando !== null) {
      const tareaExistente = tareas.find(t => t.id === idTareaEditando)
      if (tareaExistente) {
        tareaExistente.nombre = nombre
        tareaExistente.descripcion = descInput.value.trim()
        tareaExistente.categoria = categoryInput.value 
        tareaExistente.prioridad = priorityInput.value
        tareaExistente.fechaFin = dateInput.value

        updateTaskNode(tareaExistente)
        saveToLocalStorage()
      }
      idTareaEditando = null
      submitTaskBtn.textContent = 'Guardar'
    } else {
      const nuevaTarea = {
        id: crypto.randomUUID(),
        nombre: nombre,
        descripcion: descInput.value.trim(),
        categoria: categoryInput.value,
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
    priorityInput.value = 'media'
    modalTarea.close()
  })
}