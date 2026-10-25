export function initEventos() {
  const eventoForm = document.getElementById('eventoForm');
  const eventosList = document.getElementById('eventosList');
  const eventoNombre = document.getElementById('eventoNombre');
  const eventoFecha = document.getElementById('eventoFecha');
  const eventoHora = document.getElementById('eventoHora');
  const eventoNotas = document.getElementById('eventoNotas');

  if (!eventosList) return;

  let eventos = JSON.parse(localStorage.getItem('eventos')) || [];

  const saveEventosToLocalStorage = () => {
    localStorage.setItem('eventos', JSON.stringify(eventos));
  };

  // Restringir la fecha para que no sea anterior a hoy
  const setMinDate = () => {
    if (!eventoFecha) return;
    const hoy = new Date();
    const year = hoy.getFullYear();
    const month = String(hoy.getMonth() + 1).padStart(2, '0');
    const day = String(hoy.getDate()).padStart(2, '0');
    eventoFecha.min = `${year}-${month}-${day}`;
  };
  setMinDate();

  const renderEventos = () => {
    eventosList.innerHTML = '';

    // Ordenar eventos por fecha
    eventos.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

    eventos.forEach(evento => {
      const li = document.createElement('li');
      li.classList.add('gasto-item'); 
      li.style.borderLeftColor = 'var(--primary-indigo)';

      const infoDiv = document.createElement('div');
      infoDiv.classList.add('gasto-concepto');
      
      const titulo = document.createElement('strong');
      titulo.textContent = evento.nombre;
      
      const detalles = document.createElement('small');
      detalles.textContent = `${evento.fecha}${evento.hora ? ' | ' + evento.hora : ''}${evento.notas ? ' | ' + evento.notas : ''}`;
      detalles.style.color = 'var(--text-secondary)';
      detalles.style.display = 'block';
      detalles.style.marginTop = '4px';

      infoDiv.appendChild(titulo);
      infoDiv.appendChild(detalles);

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Eliminar';
      deleteBtn.type = 'button';
      deleteBtn.classList.add('btn-delete-gasto');

      deleteBtn.addEventListener('click', () => {
        eventos = eventos.filter(e => e.id !== evento.id);
        saveEventosToLocalStorage();
        renderEventos();
      });

      li.appendChild(infoDiv);
      li.appendChild(deleteBtn);
      eventosList.appendChild(li);
    });
  };

  renderEventos();

  // Guardar Evento de forma totalmente blindada
  if (eventoForm) {
    eventoForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!eventoNombre.value.trim() || !eventoFecha.value) return;

      const nuevoEvento = {
        id: crypto.randomUUID(),
        nombre: eventoNombre.value.trim(),
        fecha: eventoFecha.value,
        hora: eventoHora.value || '',
        notas: eventoNotas.value.trim()
      };

      eventos.push(nuevoEvento);
      saveEventosToLocalStorage();
      renderEventos();
      
      eventoForm.reset();
      setMinDate(); // Resetea la fecha mínima al limpiar
    });
  }
}