export function initResumen() {
  const resumenGastado = document.getElementById('resumenGastado');
  const resumenLimiteText = document.getElementById('resumenLimiteText');
  const resumenPendientesNum = document.getElementById('resumenPendientesNum');
  const resumenUrgentesText = document.getElementById('resumenUrgentesText');
  const resumenCompletadasNum = document.getElementById('resumenCompletadasNum');

  const actualizarResumen = () => {
    // 1. Tareas
    const tareas = JSON.parse(localStorage.getItem('tareas')) || [];
    const total = tareas.length;
    const completadas = tareas.filter(t => t.completada).length;
    const pendientes = total - completadas;
    const urgentes = tareas.filter(t => !t.completada && t.prioridad === 'alta').length;
    const porcentaje = total > 0 ? Math.round((completadas / total) * 100) : 0;

    if (resumenPendientesNum) resumenPendientesNum.textContent = `${pendientes} Tareas`;
    if (resumenUrgentesText) resumenUrgentesText.textContent = `${urgentes} Urgentes`;
    if (resumenCompletadasNum) resumenCompletadasNum.textContent = `${porcentaje}%`;

    // 2. Gastos y Presupuesto
    const gastos = JSON.parse(localStorage.getItem('gastos')) || [];
    const presupuestoLimit = parseFloat(localStorage.getItem('presupuesto')) || 0;
    const totalGastado = gastos.reduce((acc, g) => acc + parseFloat(g.cantidad || 0), 0);

    if (resumenGastado) resumenGastado.textContent = `${totalGastado.toFixed(2).replace('.', ',')} €`;
    if (resumenLimiteText) resumenLimiteText.textContent = `Limite: ${presupuestoLimit.toFixed(2).replace('.', ',')} €`;

    // 3. Próximas Entregas (Tareas de esta semana)
    const eventosContainer = document.getElementById('resumenEventosList');
    if (eventosContainer) {
      eventosContainer.innerHTML = '';

      const now = new Date();
      const hoyString = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      
      const timestampHoy = new Date(hoyString).getTime();
      const timestampLimite = timestampHoy + (7 * 24 * 60 * 60 * 1000); // 7 días exactos

      const tareasEstaSemana = tareas.filter(t => {
        if (t.completada || !t.fechaFin) return false;
        const timestampTarea = new Date(t.fechaFin).getTime();
        return timestampTarea >= timestampHoy && timestampTarea <= timestampLimite;
      });

      if (tareasEstaSemana.length === 0) {
        eventosContainer.innerHTML = '<p class="resumen-empty-text">No hay entregas pendientes para esta semana.</p>';
      } else {
        tareasEstaSemana.sort((a, b) => new Date(a.fechaFin) - new Date(b.fechaFin));
        tareasEstaSemana.forEach(tarea => {
          const div = document.createElement('div');
          div.className = 'resumen-evento-item';
          
          div.innerHTML = `
            <strong class="resumen-evento-titulo">${tarea.nombre}</strong>
            <span class="resumen-evento-detalles">Finaliza: ${tarea.fechaFin} | Prioridad: ${tarea.prioridad.toUpperCase()}</span>
          `;
          eventosContainer.appendChild(div);
        });
      }
    }
  };

  // Lógica de la Nota Rápida
  const notaRapidaInput = document.getElementById('notaRapidaInput');
  if (notaRapidaInput) {
    notaRapidaInput.value = localStorage.getItem('lifeos_nota_rapida') || '';
    notaRapidaInput.addEventListener('input', () => {
      localStorage.setItem('lifeos_nota_rapida', notaRapidaInput.value);
    });
  }

  // Actualizar al hacer clic en la pestaña de resumen
  const menuList = document.getElementById('menuList');
  if (menuList) {
    menuList.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (link && link.getAttribute('href') === '#view-resumen') {
        actualizarResumen();
      }
    });
  }

  actualizarResumen();
}