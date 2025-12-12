import {create } from "zustand";
import  axiosInstance  from "../utils/axios.jsx";
import toast from "react-hot-toast";

export const useAdminStore = create((set,get) => ({
  authUser: null,
  file:[],
  isSigningUp: false,
  isLoggingIn: false,
 
  
 checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");

      set({ authUser: res.data });
      // get().connectSocket();
    } catch (error) {
      console.log("Error in checkAuth:", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },
  signup: async (data)=>{
    try{
      set({isSigningUp:true}  );
      const res= await axiosInstance.post("/auth/signup",data);
      set({authUser:res.data});
      toast.success("Signup successful");
    }
    catch(error){
      toast.error(error.response.data.message );
    }
    finally{
      set({isSigningUp:false})
    }
  },
  login: async (data)=>{
    try{
      set({isLoggingIn:true}  );
      const res= await axiosInstance.post("/auth/login",data);
      set({authUser:res.data});
      toast.success("Login successful");
      }
      catch(error){
        toast.error(error.response.data.message );
      } 
      finally{
        set({isLoggingIn:false})  
      }
  },
logout: async () => {
    try {
      await axiosInstance.post("/auth/logout"); // call backend logout
      set({ authUser: null }); // clear auth state
      toast.success("Logout successful");
    } catch (error) {
      console.log("Error while logging out:", error);
      toast.error("Logout failed");
    }
  },

}));