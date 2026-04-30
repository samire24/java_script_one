const express = require("express");

const app = express();

// body parsing middleware
app.use(express.json());

let todos = [
    {id :1, task:"Learn Node.js", complete : false},
    {id :1, task:"Learn Node.js", complete : false}
]; 

//Get ALL

app.get('/todos', (req, res)=>{
    res.status(200).json(todos); //send array as json
})

app.post('/todos', (req, res)=>{
    const newTodo ={id: todos.length +1, ... req.body}; //auto-ID
    todos.push(newTodo);
    res.status(200).json(newTodo);
})

app.patch('/todo:id')