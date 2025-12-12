import mongoose from "mongoose";    

const adminSchema = new mongoose.Schema({
    username: 
    { type: String,
     required: true, 
     },
    email:
     { type: String, 
        required: true, 
        unique: true },
    password: 
    { type: String, 
        required: true },

   contactNumber:{
    type: String,
    maxlength:10
   },
  role: {
    type: String,
    enum: ["driver", "police"], // allowed roles
    default: "driver",
  },  
   
   
}, { timestamps: true });   
   
    
const Admin = mongoose.model('Admin', adminSchema);
export default Admin;