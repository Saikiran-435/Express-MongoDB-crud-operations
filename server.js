const express = require('express');
const mongoose = require('mongoose');
const app = express();
const BrandName = require('./model');
app.use(express.json());


mongoose.connect('mongodb+srv://saikirankopparthi435_db_user:Sai435Mongo@cluster0.gt54d7r.mongodb.net/?appName=Cluster0').then(
    () => console.log('DB Connected...')
).catch(err => console.log(err));

app.post('/addproducts', async(req, res) =>{

    const {brandname} = req.body;
    try{
        const newData = new BrandName({brandname});
        await newData.save();
        return res.json(await BrandName.find());
    }
    catch(err){
    console.log(err.message);
    }
}); 

app.get('/getallproducts', async(req, res) =>{
    try{
      const allData = await BrandName.find();
      return res.json(allData);
    }
    catch(err){
        console.log(err.message);
    }
});

app.get('/getallproducts/:id', async(req, res) =>{
    try{
     const Data = await BrandName.findById(req.params.id);
     return res.json(Data);
    }
    catch(err){
        console.log(err.message);
    }
});

app.put('/updateproducts/:id', async(req, res) =>{
    const {brandname} = req.body;
    try{
      const updateData = await BrandName.findByIdAndUpdate(req.params.id, {brandname}, {new : true});
      return res.json(updateData);
    }
    catch(err){
        console.loh(err.message);
    }
});

app.delete('/deleteproducts/:id', async(req, res) =>{
    try{
     await BrandName.findByIdAndDelete(req.params.id);
     return res.json(await BrandName.find());
    }
    catch(err){
        console.log(err.message);
    }
});

app.listen(35000, ()=>{
    console.log('Server is Running...');
});