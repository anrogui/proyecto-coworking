// exportamos la función para poder usarla en el main.js
export function initGastos() {
  // Seleccionar elementos del DOM de gastos
  const gastosForm = document.getElementById('gastosForm')
  const gastosList = document.getElementById('gastosList')
  const gastoConcepto = document.getElementById('gastoConcepto')
  const gastoCantidad = document.getElementById('gastoCantidad')

  // Cargar gastos desde localStorage al iniciar
  let gastos = JSON.parse(localStorage.getItem('gastos')) || []

  // Guardar en localStorage
  const saveGastosToLocalStorage = () => {
    localStorage.setItem('gastos', JSON.stringify(gastos))
  }

  // Crear y pintar los nodos de gastos
  const renderGastos = () => {
    gastosList.innerHTML = '' // Limpiar lista visualmente

    gastos.forEach(gasto => {
      // crea la tarjeta principal de la lista y le añade su clase css
      const li = document.createElement('li')
      li.classList.add('gasto-item')

      // crea el texto con el nombre del gasto y le asigna su clase css
      const conceptoSpan = document.createElement('span')
      conceptoSpan.textContent = gasto.concepto
      conceptoSpan.classList.add('gasto-concepto')

      // crea el contenedor invisible para agrupar el precio y el botón a la derecha
      const controlesDiv = document.createElement('div')
      controlesDiv.classList.add('gasto-controles')

      // crea el texto del precio, le pone el signo menos y su clase css roja
      const cantidadSpan = document.createElement('span')
      cantidadSpan.textContent = `-${parseFloat(gasto.cantidad).toFixed(2)} €`
      cantidadSpan.classList.add('gasto-cantidad')

      // crea el botón de eliminar, le pone texto y le asigna su clase css
      const deleteBtn = document.createElement('button')
      deleteBtn.textContent = 'Eliminar'
      deleteBtn.type = 'button'
      deleteBtn.classList.add('btn-delete-gasto')

      // detecta el clic en el botón para borrar ese gasto específico
      deleteBtn.addEventListener('click', () => {
        // elimina el gasto de la lista filtrando su id
        gastos = gastos.filter(g => g.id !== gasto.id)
        // guarda la lista actualizada en el navegador
        saveGastosToLocalStorage()
        // vuelve a pintar la lista visualmente sin el gasto borrado
        renderGastos()
      })

      // mete el precio y el botón de borrar dentro de su cajita derecha
      controlesDiv.appendChild(cantidadSpan)
      controlesDiv.appendChild(deleteBtn)
      
      // mete el texto del concepto y la cajita derecha dentro de la tarjeta
      li.appendChild(conceptoSpan)
      li.appendChild(controlesDiv)
      
      // añade la tarjeta terminada a la lista html
      gastosList.appendChild(li)
    })
  }

  // Pintar los gastos la primera vez que se carga
  renderGastos()

  // Evento al enviar el formulario de gastos
  gastosForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const concepto = gastoConcepto.value.trim()
    const cantidad = gastoCantidad.value

    if (!concepto || !cantidad) {
      alert('Por favor, rellena el concepto y la cantidad del gasto.')
      return
    }

    const nuevoGasto = {
      id: crypto.randomUUID(),
      concepto: concepto,
      cantidad: cantidad
    }

    gastos.push(nuevoGasto)
    saveGastosToLocalStorage()
    
    renderGastos()
    gastosForm.reset()
    gastoConcepto.focus() // Devuelve el cursor al primer campo
  })
}