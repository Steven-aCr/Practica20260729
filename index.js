const express = require('express');
const app = express();

app.use(express.json());

app.get('/api/prueba' , (req, res) => {
    res.status(200).json({
        mensaje: 'Respuesta GET recibida con exito!'
    });
});

app.post('/api/prueba', (req, res) => {
    const datosRecibidos = req.body;

    res.status(201).json({
        mensaje: 'Respuesta POST recibida',
        datos: datosRecibidos
    });
});

app.put('/api/prueba/:id', (req, res)=>{
    const{id}= req.params;
    const datosNuevos = req.body;

    res.status(200).json({
        mensaje: `Respuesta PUT: Actualizando ID ${id}`,
        datos: datosNuevos
    });
});

app.delete('/api/prueba/:id', (req, res) =>{
    const{id} =req.params;
    
    res.status(200).json({
        mensaje: `Respuesta DELETE: Recurso con ID ${id} eliminado`
    });
});

app.listen(3000, () =>{
    console.log('Servidor corriendo en http://localhost:3000');
});