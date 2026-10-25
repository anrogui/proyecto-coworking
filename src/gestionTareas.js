import { renderSelectCategorias, inicializarEventosCategorias, renderCategoriasWidget } from './categorias.js'

export function initTareas() {
  const taskForm = document.getElementById('taskForm')
  const taskList = document.getElementById('taskList')
  const submitTaskBtn = document.getElementById('submitTask')
  const nameInput = document.getElementById('taskInput')
  const descInput = document.getElementById('taskDescription')
  const categoryInput = document.getElementById('taskCategory') 
  const priorityInput = document.getElementById('taskPriority')
  const dateInput = document.getElementById('taskDuedate')

  const quickTaskForm = document.getElementById('quickTaskForm')
  const quickTaskInput = document.getElementById('quickTaskInput')
  const quickTaskDuedate = document.getElementById('quickTaskDuedate')

  const modalTarea = document.getElementById('modalTarea')
  const btnHeaderTarea = document.getElementById('btnHeaderTarea')
  const btnCancelarTarea = document.getElementById('btnCancelarTarea')

  const searchInput = document.getElementById('searchInput')
  const filterPriority = document.getElementById('filterPriority')

  if (!taskList) return

  let tareas = JSON.parse(localStorage.getItem('tareas')) || []
  let idTareaEditando = null

  // Progreso general de tareas (completadas vs total global)
  const actualizarProgresoGlobal = (tareasArray) => {
    const porcentajeEl = document.getElementById('taskProgressPercentage')
    const barraEl = document.getElementById('taskProgressBar')
    const textoEl = document.getElementById('taskProgressText')

    if (!porcentajeEl || !barraEl || !textoEl) return

    const total = tareasArray.length
    const completadas = tareasArray.filter(t => t.completada).length
    const porcentaje = total > 0 ? Math.round((completadas / total) * 100) : 0

    porcentajeEl.textContent = `${porcentaje}%`
    barraEl.style.width = `${porcentaje}%`
    textoEl.textContent = `${completadas} de ${total} tareas completadas`
  }

  const saveToLocalStorage = () => {
    localStorage.setItem('tareas', JSON.stringify(tareas))
    renderCategoriasWidget(tareas) 
    actualizarProgresoGlobal(tareas)
  }
  
  const setMinDate = () => {
    const hoy = new Date()
    const year = hoy.getFullYear()
    const month = String(hoy.getMonth() + 1).padStart(2, '0')
    const day = String(hoy.getDate()).padStart(2, '0')
    const minDate = `${year}-${month}-${day}`
    
    if (dateInput) dateInput.min = minDate
    if (quickTaskDuedate) quickTaskDuedate.min = minDate
  }
  setMinDate()

  renderSelectCategorias()
  inicializarEventosCategorias(() => {
    renderCategoriasWidget(tareas)
  })

  if (btnHeaderTarea && modalTarea) {
    btnHeaderTarea.addEventListener('click', () => {
      modalTarea.showModal()
    })
  }

  if (btnCancelarTarea && modalTarea) {
    btnCancelarTarea.addEventListener('click', () => {
      modalTarea.close()
      if (taskForm) taskForm.reset()
      idTareaEditando = null
      submitTaskBtn.textContent = 'Guardar Tarea'
    })
  }
  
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
    infoText.textContent = `${tarea.nombre} - ${tarea.descripcion || ''} [${tarea.categoria || 'Otros'}] [${tarea.prioridad.toUpperCase()}] - Finaliza: ${tarea.fechaFin}`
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
      modalTarea.showModal()
    })

    const deleteBtn = document.createElement('button')
    deleteBtn.textContent = 'Eliminar'
    deleteBtn.type = 'button'
    deleteBtn.addEventListener('click', () => {
      if (idTareaEditando === tarea.id) {
        idTareaEditando = null
        submitTaskBtn.textContent = 'Guardar Tarea'
        taskForm.reset()
      }
      tareas = tareas.filter(t => t.id !== tarea.id)
      saveToLocalStorage()
      renderTareasList()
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
      infoText.textContent = `${tarea.nombre} - ${tarea.descripcion || ''} [${tarea.categoria || 'Otros'}] [${tarea.prioridad.toUpperCase()}] - Finaliza: ${tarea.fechaFin}`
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

  const renderTareasList = () => {
    taskList.innerHTML = ''

    const textoBusqueda = searchInput ? searchInput.value.toLowerCase() : ''
    const prioridadFiltro = filterPriority ? filterPriority.value : 'todas'

    const tareasFiltradas = tareas.filter(tarea => {
      const coincideTexto = tarea.nombre.toLowerCase().includes(textoBusqueda) || 
                            (tarea.descripcion && tarea.descripcion.toLowerCase().includes(textoBusqueda))
      const coincidePrioridad = prioridadFiltro === 'todas' || tarea.prioridad === prioridadFiltro
      
      return coincideTexto && coincidePrioridad
    })

    tareasFiltradas.forEach(tarea => {
      taskList.appendChild(createTaskNode(tarea))
    })

    renderCategoriasWidget(tareas)
  }

  if (searchInput) {
    searchInput.addEventListener('input', renderTareasList)
  }
  if (filterPriority) {
    filterPriority.addEventListener('change', renderTareasList)
  }

  renderTareasList()
  actualizarProgresoGlobal(tareas)

  if (quickTaskForm) {
    quickTaskForm.addEventListener('submit', (event) => {
      event.preventDefault()
      
      const nuevaTarea = {
        id: crypto.randomUUID(),
        nombre: quickTaskInput.value.trim(),
        descripcion: '', 
        categoria: 'Otros',
        prioridad: 'media', 
        fechaFin: quickTaskDuedate.value,
        completada: false
      }

      tareas.push(nuevaTarea)
      saveToLocalStorage()
      renderTareasList()
      quickTaskForm.reset()
    })
  }

  if (taskForm) {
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

          saveToLocalStorage()
        }
        idTareaEditando = null
        submitTaskBtn.textContent = 'Guardar Tarea'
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
        saveToLocalStorage()
      }

      renderTareasList() 
      taskForm.reset()
      priorityInput.value = 'media'
      if (modalTarea) modalTarea.close()
    })
  }
}