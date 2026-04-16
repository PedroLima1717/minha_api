const sqlite3 = require('sqlite3').verbose();
const dbPatch = './infra/database.db';

function openDbConnection(){
    let db = new sqlite3.Database(dbPatch, sqlite3.OPEN_READWRITE, (err)=>{
        if(err){
            console.error('Erro ao abrir o banco de dados')
        }
    });
    return db;
};

function getAllClientes(callback){
    const db = openDbConnection();
    db.all("SELECT * FROM clientes", [], (err, rows)=>{
        db.close();
        callback(err, rows);
    });
};

function getClienteByd(id, callback){
    const db = openDbConnection();
    db.get("SELECT * FROM clientes where id=?", [id], (err, rows)=>{
        db.close()
        callback(err, rows)
    });
};

function createCliente(cliente, callback){
    const {nome, cpf, email, telefone} = cliente;
    const db = openDbConnection()
    db.run("INSERT INTO clientes(nome, cpf, email, telefone) VALUES (?,?,?,?)", [nome, cpf, email, telefone], function(err){
    db.close();
    callback(err, {id: this.lastID})
    })
}

function updateCliente(id, cliente, callback){
    const {nome, cpf, email, telefone} = cliente;
    const db = openDbConnection();
    db.run("UPDATE clientes SET nome=?, cpf=?, email=?, telefone=? where id=?", [nome, cpf, email, telefone, id], function(err){
        db.close()
        callback(err, {change:this.changes});
    });
};

function deleteCliente(id, callback){
    const db = openDbConnection();
    db.run("DELETE FROM clientes WHERE id=?", [id], function(err){
        db.close();
        callback(err, {changes: this.changes});
    });
}

module.exports ={
    getAllClientes,
    getClienteByd,
    createCliente,
    updateCliente,
    deleteCliente
}