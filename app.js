const express = require('express');
const userRoutes =require('./routes/userRoutes.js');
const mongoose = require('mongoose');
const path = require('path');
const cors = require ('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));

mongoose.connect('mongodb://localhost:27017/Dashboard')
.then(()=> console.log('MongoDB connected succesfully'))
.catch((err)=> console.log(err));

app.use('/api',userRoutes);

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'public/index.html'));
});

app.listen(3000,()=> console.log('server running on http://localhost:3000'));
