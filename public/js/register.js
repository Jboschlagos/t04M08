// register.js
async function registrar() {
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const respuesta = document.getElementById('respuesta');

    try {
        const res = await fetch('/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, email, password })
        });

        const data = await res.json();

        if (data.ok) {
            respuesta.innerHTML = `
        <div class="alert alert-success">
          <i class="bi bi-check-circle"></i> ${data.mensaje}
          <hr>
          <p class="mb-0 small">Abre <strong>usuarios.json</strong> en VS Code — verás que tu password quedó como hash, no en texto plano.</p>
        </div>`;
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