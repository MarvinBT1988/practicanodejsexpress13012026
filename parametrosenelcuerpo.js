const express = require('express');
const app = express();

// MIDDLEWARES fundamentales
app.use(express.json()); // Para procesar JSON
app.use(express.urlencoded({ extended: true })); // Para procesar formularios (x-www-form-urlencoded)

app.put('/usuario', (req, res) => {
   
    // 1. Obtener parámetros del BODY
    const { nombre, email } = req.body;

    console.log(`Actualizando usuario  con nombre: ${nombre} y email: ${email}`);

    res.status(200).send({
        mensaje: "Datos recibidos correctamente",
        email: req.body.email
    });
});

app.delete('/usuario/:id', (req, res) => {
   
    // 1. Obtener parámetros del BODY
    const { id } = req.params;

   
    res.status(200).send({
        mensaje: "Datos recibidos correctamente",
        idUsuario: id
    });
});

app.get('/perfil', (req, res) => {
    // Opción A: Acceder como propiedad de objeto
    const {nombre} = req.headers;

    // Opción B: Usar el método .get() de Express (más robusto)
    const apellido = req.get('apellido');


    console.log('nombre recibido:', nombre);
    console.log('apellido recibido:', apellido);

    res.send({ mensaje: 'Headers recibidos' });
});

app.listen(3000, () => console.log('Servidor en puerto 3000'));