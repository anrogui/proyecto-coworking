export function initGastos() {
  // 1. Capturamos los elementos (con cuidado de que existan)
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

  // 2. Si no hay lista donde pintar, avisamos por consola y paramos para no romper la web
  if (!gastosList) {
    console.error('🚨 LifeOS: No se ha encontrado el <ul> con id="gastosList" en el HTML.')
    return
  }

  // 3. Cargar gastos guardados
  let gastos = []
  try {
    gastos = JSON.parse(localStorage.getItem('gastos')) || []
  } catch (error) {
    console.error('🚨 LifeOS: Error al leer los gastos del localStorage', error)
  }

  const saveGastosToLocalStorage = () => {
    localStorage.setItem('gastos', JSON.stringify(gastos))
  }

  // 4. Función segura para pintar los gastos
  const renderGastos = () => {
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
        renderGastos()
      })

      controlesDiv.appendChild(cantidadSpan)
      controlesDiv.appendChild(deleteBtn)
      
      li.appendChild(conceptoDiv)
      li.appendChild(controlesDiv)
      
      gastosList.appendChild(li)
    })
  }

  // Pintamos los gastos la primera vez
  renderGastos()

  // 5. ABRIR MODAL
  if (btnHeaderGasto && modalGasto) {
    btnHeaderGasto.addEventListener('click', () => {
      modalGasto.showModal()
    })
  } else {
    console.warn('⚠️ LifeOS: Falta el botón btnHeaderGasto o el modalGasto en el HTML.')
  }

  // 6. CERRAR MODAL
  if (btnCancelarGasto && modalGasto) {
    btnCancelarGasto.addEventListener('click', () => {
      modalGasto.close()
      if (gastosForm) gastosForm.reset()
    })
  }

  // 7. EVENTO: FORMULARIO RÁPIDO
  if (quickGastoForm) {
    quickGastoForm.addEventListener('submit', (event) => {
      event.preventDefault()

      if (!quickGastoConcepto || !quickGastoCantidad) {
        console.error('🚨 LifeOS: Faltan los inputs del formulario rápido de gastos.')
        return
      }

      const nuevoGasto = {
        id: crypto.randomUUID(),
        concepto: quickGastoConcepto.value.trim(),
        cantidad: quickGastoCantidad.value,
        categoria: 'Otros' 
      }

      gastos.push(nuevoGasto)
      saveGastosToLocalStorage()
      renderGastos()
      
      quickGastoForm.reset()
      quickGastoConcepto.focus()
    })
  }

  // 8. EVENTO: MODAL COMPLETO
  if (gastosForm) {
    gastosForm.addEventListener('submit', (event) => {
      event.preventDefault()

      if (!gastoConcepto || !gastoCantidad) {
        console.error('🚨 LifeOS: Faltan los inputs del modal de gastos.')
        return
      }

      const nuevoGasto = {
        id: crypto.randomUUID(),
        concepto: gastoConcepto.value.trim(),
        cantidad: gastoCantidad.value,
        categoria: gastoCategory ? gastoCategory.value : 'Otros'
      }

      gastos.push(nuevoGasto)
      saveGastosToLocalStorage()
      renderGastos()
      
      gastosForm.reset()
      if (modalGasto) modalGasto.close()
    })
  }
}