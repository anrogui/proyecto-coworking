export function initGastos() {
  // 1. Elementos del DOM (Formularios y Modales)
  const gastosForm = document.getElementById('gastosForm')
  const gastosList = document.getElementById('gastosList')
  const gastoConcepto = document.getElementById('gastoConcepto')
  const gastoCantidad = document.getElementById('gastoCantidad')
  const gastoCategory = document.getElementById('gastoCategory')

  const quickGastoForm = document.getElementById('quickGastoForm')
  const quickGastoConcepto = document.getElementById('quickGastoConcepto')
  const quickGastoCantidad = document.getElementById('quickGastoCantidad')

  const modalGasto = document.getElementById('modalGasto')
  const btnHeaderGasto = document.getElementById('btnHeaderGasto')
  const btnCancelarGasto = document.getElementById('btnCancelarGasto')

  // 2. Elementos del Presupuesto (US-09)
  const formPresupuesto = document.getElementById('formPresupuesto')
  const inputPresupuesto = document.getElementById('inputPresupuesto')
  const txtGastado = document.getElementById('txtGastado')
  const txtPresupuesto = document.getElementById('txtPresupuesto')
  const barPresupuesto = document.getElementById('barPresupuesto')

  // Cargar datos guardados
  let gastos = JSON.parse(localStorage.getItem('gastos')) || []
  let presupuestoLimit = parseFloat(localStorage.getItem('presupuesto')) || 0

  const saveGastosToLocalStorage = () => {
    localStorage.setItem('gastos', JSON.stringify(gastos))
  }

  // 3. Lógica del Presupuesto
  const renderPresupuesto = () => {
    if (!txtGastado) return

    // Sumar todos los gastos actuales
    const totalGastado = gastos.reduce((acc, gasto) => acc + parseFloat(gasto.cantidad), 0)
    
    // Pintar textos
    txtGastado.textContent = `${totalGastado.toFixed(2)} €`
    txtPresupuesto.textContent = `${presupuestoLimit.toFixed(2)} €`

    // Calcular porcentaje de la barra
    let porcentaje = 0
    if (presupuestoLimit > 0) {
      porcentaje = (totalGastado / presupuestoLimit) * 100
    }

    // Que la barra no se salga del 100% visualmente
    barPresupuesto.style.width = `${Math.min(porcentaje, 100)}%`

    // Colores según lo que te acerques al límite
    if (totalGastado > presupuestoLimit && presupuestoLimit > 0) {
      // Te pasaste (Rojo)
      barPresupuesto.style.backgroundColor = 'var(--danger-red)'
      txtGastado.style.color = 'var(--danger-red)'
    } else if (porcentaje >= 80) {
      // Peligro, cerca del límite (Naranja)
      barPresupuesto.style.backgroundColor = 'var(--warning-amber)'
      txtGastado.style.color = 'var(--warning-amber)'
    } else {
      // Todo bien (Azul normal)
      barPresupuesto.style.backgroundColor = 'var(--primary-indigo)'
      txtGastado.style.color = 'var(--danger-red)' // mantenemos el texto del gasto en rojo suave como querías
    }
  }

  // 4. Pintar Gastos (y actualizar presupuesto)
  const renderGastos = () => {
    if (!gastosList) return
    gastosList.innerHTML = '' 

    gastos.forEach(gasto => {
      const li = document.createElement('li')
      li.classList.add('gasto-item')

      const conceptoDiv = document.createElement('div')
      conceptoDiv.classList.add('gasto-concepto')
      conceptoDiv.textContent = `${gasto.concepto} `

      const categoriaSmall = document.createElement('small')
      categoriaSmall.textContent = `[${gasto.categoria || 'Otros'}]`
      conceptoDiv.appendChild(categoriaSmall)

      const controlesDiv = document.createElement('div')
      controlesDiv.classList.add('gasto-controles')

      const cantidadSpan = document.createElement('span')
      cantidadSpan.textContent = `-${parseFloat(gasto.cantidad).toFixed(2)} €`
      cantidadSpan.classList.add('gasto-cantidad')

      const deleteBtn = document.createElement('button')
      deleteBtn.textContent = 'Eliminar'
      deleteBtn.type = 'button'
      deleteBtn.classList.add('btn-delete-gasto')

      deleteBtn.addEventListener('click', () => {
        gastos = gastos.filter(g => g.id !== gasto.id)
        saveGastosToLocalStorage()
        renderGastos() // Repinta gastos y presupuesto
      })

      controlesDiv.appendChild(cantidadSpan)
      controlesDiv.appendChild(deleteBtn)
      
      li.appendChild(conceptoDiv)
      li.appendChild(controlesDiv)
      
      gastosList.appendChild(li)
    })

    // Actualizamos el widget del presupuesto siempre que cambien los gastos
    renderPresupuesto()
  }

  renderGastos()

  //definir presupuesto
  if (formPresupuesto) {
    formPresupuesto.addEventListener('submit', (event) => {
      event.preventDefault()
      const nuevoLimite = parseFloat(inputPresupuesto.value)
      if (nuevoLimite >= 0) {
        presupuestoLimit = nuevoLimite
        localStorage.setItem('presupuesto', presupuestoLimit) // Guardamos el límite
        renderPresupuesto() // Repintamos la barra
        formPresupuesto.reset()
      }
    })
  }

  //modal gastos
  if (btnHeaderGasto && modalGasto) {
    btnHeaderGasto.addEventListener('click', () => modalGasto.showModal())
  }
  if (btnCancelarGasto && modalGasto) {
    btnCancelarGasto.addEventListener('click', () => {
      modalGasto.close()
      if (gastosForm) gastosForm.reset()
    })
  }

  //form rapido
  if (quickGastoForm) {
    quickGastoForm.addEventListener('submit', (event) => {
      event.preventDefault()
      const nuevoGasto = {
        id: crypto.randomUUID(),
        concepto: quickGastoConcepto.value.trim(),
        cantidad: quickGastoCantidad.value,
        categoria: 'Otros' 
      }
      gastos.push(nuevoGasto)
      saveGastosToLocalStorage()
      renderGastos() // Repinta gastos y presupuesto
      quickGastoForm.reset()
      quickGastoConcepto.focus()
    })
  }

  // modal completo
  if (gastosForm) {
    gastosForm.addEventListener('submit', (event) => {
      event.preventDefault()
      const nuevoGasto = {
        id: crypto.randomUUID(),
        concepto: gastoConcepto.value.trim(),
        cantidad: gastoCantidad.value,
        categoria: gastoCategory ? gastoCategory.value : 'Otros'
      }
      gastos.push(nuevoGasto)
      saveGastosToLocalStorage()
      renderGastos() // Repinta gastos y presupuesto
      gastosForm.reset()
      if (modalGasto) modalGasto.close()
    })
  }
}