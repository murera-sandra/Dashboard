const User = require('../models/User');

exports.getUsers = async(req,res)=>{
    try{
   
    const users = await User.find();
    res.json(users);
} catch(error){
    console.error('error fetching users:',error);
    res.status(500).json({error:"failed to fetch users"})
}
     
    };


exports.addUser = async(req,res) =>{
    try{

    const {name, age} = req.body;

    if(!name ||!age){
        return res.status(400).json({error:'Name and age are required'})
    }

    const newUser =await User.create({name,age});
    
    res.status(201).json(newUser);

    } catch(error){
        console.error('Error adding user:',error);
        res.status(500).json({error:"failed to add user"})
    }
};

exports.deleteUser = async (req,res)=>{
    try{
        const {id} = req.params;
        await User.findByIdAndDelete(id);
        res.json({message:'User deleted successfully'});
    } catch(error){
        console.error('Error deleting user:', error);
        res.status(500).json({error:'failed to delete user'});
    }
};