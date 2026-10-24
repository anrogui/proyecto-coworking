// exportamos la función para poder usarla en el main.js
export function initGastos() {
  // seleccionar elementos del dom de gastos
  const gastosForm = document.getElementById('gastosForm')
  const gastosList = document.getElementById('gastosList')
  const gastoConcepto = document.getElementById('gastoConcepto')
  const gastoCantidad = document.getElementById('gastoCantidad')
  const gastoCategory = document.getElementById('gastoCategory') // pillamos el select de la categoría

  // cargar gastos desde localstorage al iniciar
  let gastos = JSON.parse(localStorage.getItem('gastos')) || []

  // guardar en localstorage
  const saveGastosToLocalStorage = () => {
    localStorage.setItem('gastos', JSON.stringify(gastos))
  }

  // crear y pintar los nodos de gastos
  const renderGastos = () => {
    gastosList.innerHTML = '' // limpiar lista visualmente

    gastos.forEach(gasto => {
      // crea la tarjeta principal de la lista y le añade su clase css
      const li = document.createElement('li')
      li.classList.add('gasto-item')

      // crea el texto con el nombre del gasto y le asigna su clase css
      const conceptoDiv = document.createElement('div')
      conceptoDiv.classList.add('gasto-concepto')
      conceptoDiv.textContent = `${gasto.concepto} `

      // añade la categoría al lado del concepto
      const categoriaSmall = document.createElement('small')
      categoriaSmall.textContent = `[${gasto.categoria || 'Otros'}]`
      conceptoDiv.appendChild(categoriaSmall)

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
        gastos = gastos.filter(g => g.id !== gasto.id)
        saveGastosToLocalStorage()
        renderGastos()
      })

      // mete el precio y el botón de borrar dentro de su cajita derecha
      controlesDiv.appendChild(cantidadSpan)
      controlesDiv.appendChild(deleteBtn)
      
      // mete el texto del concepto y la cajita derecha dentro de la tarjeta
      li.appendChild(conceptoDiv)
      li.appendChild(controlesDiv)
      
      // añade la tarjeta terminada a la lista html
      gastosList.appendChild(li)
    })
  }

  // pintar los gastos la primera vez que se carga
  renderGastos()

  // evento al enviar el formulario de gastos
  gastosForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const concepto = gastoConcepto.value.trim()
    const cantidad = gastoCantidad.value
    const categoria = gastoCategory.value // guardamos la categoría elegida

    if (!concepto || !cantidad) {
      alert('Por favor, rellena el concepto y la cantidad del gasto.')
      return
    }

    const nuevoGasto = {
      id: crypto.randomUUID(),
      concepto: concepto,
      cantidad: cantidad,
      categoria: categoria
    }

    gastos.push(nuevoGasto)
    saveGastosToLocalStorage()
    
    renderGastos()
    gastosForm.reset()
    gastoConcepto.focus() // devuelve el cursor al primer campo
  })
}