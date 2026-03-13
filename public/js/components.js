// components.js
async function cargarComponentes() {
    const navbar = await fetch('/components/navbar.html').then(r => r.text());
    const footer = await fetch('/components/footer.html').then(r => r.text());

    document.getElementById('navbar').innerHTML = navbar;
    document.getElementById('footer').innerHTML = footer;

    mostrarUsuarioEnNavbar();
}

function mostrarUsuarioEnNavbar() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const ahora = Math.floor(Date.now() / 1000);

        if (payload.exp < ahora) {
            localStorage.removeItem('token');
            return;
        }

        const bienvenida = document.createElement('span');
        bienvenida.className = 'text-light small me-3';
        bienvenida.innerHTML = `<i class="bi bi-person-circle"></i> ${payload.nombre}`;

        const navbar = document.querySelector('.navbar > div');
        navbar.prepend(bienvenida);

    } catch (e) {
        localStorage.removeItem('token');
    }
}

cargarComponentes();