import  { Router } from "express";
import { checkAuth, signup, login, logout } from  "../controller/auth.controller.js";
import { isLoggedIn } from "../middleware/auth.middleware.js"; 
// import { upload } from "../middleware/cloudinary.middleware.js";
const router = Router();


router.post("/signup",signup)
router.post("/login",login)
router.post("/logout",logout)
// router.post("/upload",upload.single("file"), uploadFile);
router.get("/check",isLoggedIn,checkAuth)
export default router;  