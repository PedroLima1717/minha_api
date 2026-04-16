const express = require('express')
const app = express();
const port = 3000;

app.use(express.json())

const clientesRoutes = require('./routes/clienteRoutes.js')

app.use('/clientes', clientesRoutes);

app.listen(port, ()=>{
    console.log(`Servidor rodando em http://localhost:${port}/clientes`);
})