// cargamos las categorías o ponemos unas por defecto
let categoriasGuardadas = JSON.parse(localStorage.getItem('categorias')) || ['Desarrollo Web', 'Formación', 'Personal', 'Otros'];

const taskCategory = document.getElementById('taskCategory');
const gastoCategory = document.getElementById('gastoCategory');
const categoriasList = document.getElementById('categoriasList');

// función para rellenar los desplegables
export const renderSelectCategorias = () => {
  const opcionesHTML = categoriasGuardadas.map(cat => `<option value="${cat}">${cat}</option>`).join('');
  if (taskCategory) taskCategory.innerHTML = opcionesHTML;
  if (gastoCategory) gastoCategory.innerHTML = opcionesHTML;
};

// inicializar eventos 
export const inicializarEventosCategorias = (callbackActualizar) => {
  const categoriaForm = document.getElementById('categoriaForm');
  const nuevaCategoriaInput = document.getElementById('nuevaCategoriaInput');

  //añadir categoría
  if (categoriaForm) {
    categoriaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nuevaCat = nuevaCategoriaInput.value.trim();
      
      if (nuevaCat && !categoriasGuardadas.includes(nuevaCat)) {
        categoriasGuardadas.push(nuevaCat);
        localStorage.setItem('categorias', JSON.stringify(categoriasGuardadas));
        
        renderSelectCategorias(); 
        nuevaCategoriaInput.value = ''; 
        
        callbackActualizar();
      } else {
        alert('La categoría ya existe o no es válida.');
      }
    });
  }

  // borrar categoría
  if (categoriasList) {
    categoriasList.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-borrar-categoria')) {
        const catAEliminar = e.target.getAttribute('data-categoria');
        
        //categoria "otros" no se puede eliminar
        if (catAEliminar === 'Otros') {
          alert('La categoría "Otros" es obligatoria y no se puede eliminar.');
          return;
        }

        // Filtramos y guardamos
        categoriasGuardadas = categoriasGuardadas.filter(cat => cat !== catAEliminar);
        localStorage.setItem('categorias', JSON.stringify(categoriasGuardadas));
        
        // Actualizamos los selects de los formularios y el widget
        renderSelectCategorias();
        callbackActualizar();
      }
    });
  }
};

// función para pintar el widget derecho
export const renderCategoriasWidget = (tareas) => {
  if (!categoriasList) return;
  categoriasList.innerHTML = '';

  categoriasGuardadas.forEach(cat => {
    // filtramos las tareas que pertenecen a esta categoría y contamos cuántas son
    const total = tareas.filter(tarea => tarea.categoria === cat).length;

    const div = document.createElement('div');
    div.classList.add('category-item');
    
    // Solo ponemos el botón de borrar si no es la categoría "Otros"
    const btnBorrarHTML = cat !== 'Otros' 
      ? `<button class="btn-borrar-categoria" data-categoria="${cat}">✕</button>` 
      : `<span style="width: 16px;"></span>`; // espacio para que cuadre el diseño

    div.innerHTML = `
      <span>${cat}</span>
      <div style="display: flex; align-items: center; gap: 10px;">
        <span class="category-count">${total}</span>
        ${btnBorrarHTML}
      </div>
    `;
    categoriasList.appendChild(div);
  });
};