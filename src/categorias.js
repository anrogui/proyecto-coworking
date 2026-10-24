// cargamos las categorías o ponemos unas por defecto
let categoriasGuardadas = JSON.parse(localStorage.getItem('categorias')) || ['Estudios', 'Personal', 'Otros'];

const taskCategory = document.getElementById('taskCategory');
const gastoCategory = document.getElementById('gastoCategory');
const categoriasList = document.getElementById('categoriasList');

// función para rellenar los desplegables
export const renderSelectCategorias = () => {
  const opcionesHTML = categoriasGuardadas.map(cat => `<option value="${cat}">${cat}</option>`).join('');
  if (taskCategory) taskCategory.innerHTML = opcionesHTML;
  if (gastoCategory) gastoCategory.innerHTML = opcionesHTML;
};

// pasamos el callback para actualizar la lista de tareas
export const inicializarEventosCategorias = (callbackActualizar) => {
  const categoriaForm = document.getElementById('categoriaForm');
  const nuevaCategoriaInput = document.getElementById('nuevaCategoriaInput');

  if (categoriaForm) {
    categoriaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nuevaCat = nuevaCategoriaInput.value.trim();
      
      if (nuevaCat && !categoriasGuardadas.includes(nuevaCat)) {
        categoriasGuardadas.push(nuevaCat);
        localStorage.setItem('categorias', JSON.stringify(categoriasGuardadas));
        
        renderSelectCategorias(); 
        nuevaCategoriaInput.value = ''; 
        
        // ejecutar callback
        callbackActualizar();
      } else {
        alert('La categoría ya existe o no es válida.');
      }
    });
  }
};
// función para el widget de categorías (el derecho)
export const renderCategoriasWidget = (tareas) => {
  if (!categoriasList) return;
  categoriasList.innerHTML = '';

  // recorrer las categorías 
  categoriasGuardadas.forEach(cat => {
    
    // filtramos las tareas que pertenecen a esta categoría y contamos cuántas son
    const total = tareas.filter(tarea => tarea.categoria === cat).length;

    // creamos el html
    const div = document.createElement('div');
    div.classList.add('category-item');
    div.innerHTML = `
      <span>${cat}</span>
      <span class="category-count">${total}</span>
    `;
    categoriasList.appendChild(div);
  });
};