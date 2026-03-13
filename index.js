// index.js

require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs/promises');
const path = require('path');
const auth = require('./middlewares/auth');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const USUARIOS_PATH = path.join(__dirname, 'usuarios.json');

async function leerUsuarios() {
    const data = await fs.readFile(USUARIOS_PATH, 'utf-8');
    return JSON.parse(data);
}

async function guardarUsuarios(usuarios) {
    await fs.writeFile(USUARIOS_PATH, JSON.stringify(usuarios, null, 2));
}

app.post('/auth/register', async (req, res) => {
    const { nombre, email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({ ok: false, mensaje: 'Email y password son requeridos' });

    const usuarios = await leerUsuarios();

    if (usuarios.find(u => u.email === email))
        return res.status(409).json({ ok: false, mensaje: 'Email ya registrado' });

    const passwordHash = await bcrypt.hash(password, 10);
    usuarios.push({ nombre, email, passwordHash, role: 'user' });
    await guardarUsuarios(usuarios);

    return res.status(201).json({ ok: true, mensaje: 'Usuario registrado correctamente' });
});

app.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({ ok: false, mensaje: 'Email y password son requeridos' });

    const usuarios = await leerUsuarios();
    const user = usuarios.find(u => u.email === email);

    if (!user || !(await bcrypt.compare(password, user.passwordHash)))
        return res.status(401).json({ ok: false, mensaje: 'Credenciales inválidas' });

    const token = jwt.sign(
        { sub: email, nombre: user.nombre, email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES || '15m' }
    );

    return res.status(200).json({ ok: true, token });
});

app.get('/api/perfil', auth, (req, res) => {
    res.status(200).json({
        ok: true,
        data: {
            email: req.user.email,
            role: req.user.role
        }
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Frontend en http://localhost:${PORT}/login.html`);
});