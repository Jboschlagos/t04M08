// perfil.js
let countdownInterval = null;

async function verPerfil() {
  const token = localStorage.getItem('token');
  const respuesta = document.getElementById('respuesta');

  if (!token) {
    respuesta.innerHTML = `
      <div class="alert alert-warning">
        <i class="bi bi-exclamation-triangle"></i> No hay token guardado. 
        <a href="login.html">Inicia sesión primero.</a>
      </div>`;
    return;
  }

  try {
    const res = await fetch('/api/perfil', {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const data = await res.json();

    if (data.ok) {
      respuesta.innerHTML = `
        <div class="alert alert-success mt-3">
          <i class="bi bi-check-circle"></i> <strong>Acceso concedido</strong>
          <hr>
          <p class="mb-1">📧 Email: <strong>${data.data.email}</strong></p>
          <p class="mb-1">🎭 Rol: <strong>${data.data.role}</strong></p>
          <p class="mb-0">⏱️ Token expira en: <strong id="countdown"></strong></p>
        </div>`;

      iniciarCountdown();
    } else {
      respuesta.innerHTML = `
        <div class="alert alert-danger">
          <i class="bi bi-x-circle"></i> ${data.mensaje}
        </div>`;
    }

  } catch (e) {
    respuesta.innerHTML = `
      <div class="alert alert-danger">
        <i class="bi bi-x-circle"></i> Error de conexión con el servidor.
      </div>`;
  }
}

function iniciarCountdown() {
  const token = localStorage.getItem('token');
  const payload = JSON.parse(atob(token.split('.')[1]));

  if (countdownInterval) clearInterval(countdownInterval);

  countdownInterval = setInterval(() => {
    const ahora = Math.floor(Date.now() / 1000);
    const restante = payload.exp - ahora;

    if (restante <= 0) {
      clearInterval(countdownInterval);
      localStorage.removeItem('token');
      document.getElementById('respuesta').innerHTML = `
        <div class="alert alert-warning">
          <i class="bi bi-clock"></i> Tu sesión expiró. 
          Redirigiendo al login...
        </div>`;
      setTimeout(() => window.location.href = '/login.html', 2000);
      return;
    }

    const minutos = Math.floor(restante / 60);
    const segundos = restante % 60;
    const countdown = document.getElementById('countdown');
    if (countdown) {
      countdown.textContent = `${minutos}m ${segundos}s`;
    }

  }, 1000);
}

function cerrarSesion() {
  if (countdownInterval) clearInterval(countdownInterval);
  localStorage.removeItem('token');
  document.getElementById('respuesta').innerHTML = `
    <div class="alert alert-secondary">
      <i class="bi bi-box-arrow-right"></i> Sesión cerrada — token eliminado del navegador.
    </div>`;
}