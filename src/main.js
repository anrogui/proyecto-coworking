import './style.css'
import { initTareas } from './gestionTareas.js'
import { initGastos } from './gestionGastos.js'
import { initEventos } from './eventos.js'
import { initResumen } from './resumen.js'

//menú lateral
const navItems = document.querySelectorAll('.nav-item')
const viewSections = document.querySelectorAll('.view-section')

navItems.forEach(item => {
  item.addEventListener('click', (event) => {
    event.preventDefault()
    
    navItems.forEach(nav => nav.classList.remove('active'))
    item.classList.add('active')
    
    viewSections.forEach(section => section.style.display = 'none')

    const hrefValue = item.getAttribute('href')
    const targetId = hrefValue.substring(1) 
    
    document.getElementById(targetId).style.display = 'block'
  })
})

//inicializa las funciones de gestión de tareas y gastos
initTareas()
initGastos()
initEventos()
initResumen()