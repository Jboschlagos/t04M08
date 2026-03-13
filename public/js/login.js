// login.js
async function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const respuesta = document.getElementById('respuesta');

    try {
        const res = await fetch('/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (data.ok) {
            localStorage.setItem('token', data.token);
            respuesta.innerHTML = `
        <div class="alert alert-success">
          <i class="bi bi-check-circle"></i> Login exitoso — token guardado.
        </div>`;
            visualizarJWT(data.token);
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

function visualizarJWT(token) {
    const partes = token.split('.');

    const header = JSON.parse(atob(partes[0]));
    const payload = JSON.parse(atob(partes[1]));
    const signature = partes[2];

    document.getElementById('jwt-header').textContent = JSON.stringify(header, null, 2);
    document.getElementById('jwt-payload').textContent = JSON.stringify(payload, null, 2);
    document.getElementById('jwt-signature').textContent = signature;

    document.getElementById('visualizador').style.display = 'block';
}