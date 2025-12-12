import bcrypt from 'bcryptjs';
import Admin from '../models/admin.model.js';
import {generateToken} from '../utils/jwt.js';

export const signup = async (req, res) => {
    const {username,email,password,role}=req.body;
    console.log(req.body)
    try{       
        if(!username || !email || !password){
            return res.status(400).json({message: "All fields are required"});
        }   
        const existingAdmin=await Admin.findOne({email});
        if(existingAdmin){
            return res.status(400).json({message: "Admin already exists"});
        } 
        const salt = await bcrypt.genSalt(10);
        const hashedPassword =await bcrypt.hash(password,salt)
        const newAdmin=new Admin({
            username,
            email,
            password:hashedPassword ,
            role,

        })
        if(newAdmin){
        await newAdmin.save()
        generateToken(newAdmin._id,res)
        return res.status(201).json({
            _id:newAdmin._id,
            username:newAdmin.username,
            email:newAdmin.email,
            role:newAdmin.role,            
        }) }
        else{
            return res.status(400).json({message: "Invalid admin data"})
        }
    }
    catch(err){
        console.log(err)
        return res.status(500).json({message: "Internal Server Error"})    ;
    }
}

export const login= async (req,res)=>{
    try{
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({message:"All fields are required"})        
        }
        const admin =await Admin.findOne({email})
        if(!admin){
            return res.status(400).json({message:"Admin does not exist"})
        }
        const isPassword= await bcrypt.compare(password,admin.password )
        if(!isPassword){
            return res.status(400).json({message:"Invalid password"})
        }
        generateToken(admin._id,res)
        res.status(200).json({
            _id:admin._id,
            username:admin.username,
            email:admin.email,
            role:admin.role,
            message:"Login successful"            
        })
    }     
    catch(err){
        console.log("something went wrong whole loging",err)
        return res.status(500).json({message:"internal server issue"})
    }
}

//logout
export const logout= (req,res)=>{
    try{
        res.cookie("jwt","",{maxAge:0});
        res.status(200).json({message:"Logout successful"})
    }
    catch(err){
        console.log("something went wrong  while logging out",err)
        res.status(500).json({message:"internal server issue"})
    }
}

export const checkAuth = (req, res) => {
       if(req.admin){
        res.status(200).json({admin:req.admin, message: "Admin is logged in"});
       }
       else{
        res.status(401).json({message: "No admin logged in"});
        }
   
}