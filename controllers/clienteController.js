const cliente = require('../models/cliente.js')

exports.getAllClientes = (req, res) =>{
    cliente.getAllClientes((err, clientes)=>{
        if(err){
            res.status(500).send(err);
        }else {
            res.json(clientes);
        }
    });
};

exports.getClienteById = (req, res) =>{
    cliente.getClienteById(req.params.id, (err, cliente)=>{
        if (err) {
        } else if (cliente){
            res.json(cliente)
        } else {
            res.status (404).send({message: 'Cliente não encontrado'})
        }
    });
};
exports.createCliente = (req,res)=>{
    cliente.createCliente(req.body, (err, result)=>{
        if (err) {
            res.status(500).send(err)
        } else {
            res.status(201).json(result)
        }
    });
};

exports.updateCliente = (req,res) =>{
    cliente.updateCliente(req.params.id, req.body, (err, result)=>{
        if (err){
            res.status(500).send(err)
        } else if(result.changes){
            res.status(200).json(result)
        }else {
            res.status(404).send ({message:'Cliente não encontrado'})
        }
    });
};

exports.deleteCliente = (req, res) => {
    cliente.deleteCliente(req.params.id, (err, result)=>{
        if(err){
            res.status(500).send(err)
        }else if (result.changes){
        res.status(200).json({mesage: 'cliente deletado com sucesso'})
        } else{
            res.status(404).send({message: 'Cliente não encontrado'})
        }
    })
}