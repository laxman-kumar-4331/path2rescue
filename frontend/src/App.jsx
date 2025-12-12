import { Navigate, Route, Routes } from "react-router-dom";
import { useAdminStore } from "./Store/useAdminStore";
import { useEffect } from "react";



import { Login } from "./Pages/Login";
import { Signup } from "./Pages/Signup";
import { AmbulanceDashboard} from "./Pages/AmbulanceDashboard";
import { Home } from "./Pages/Home";
import {Landing} from "./Pages/Landing";


function App() {
  const { authUser, checkAuth, isCheckingAuth } = useAdminStore();
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  console.log(authUser);
  // if (isCheckingAuth) {
  //   <div className="flex items-center justify-center h-screen">
  //     <Loader className="animate-spin h-10 w-10 text-blue-600" />
  //   </div>;
  // }
  return (
    <>
      
      <Routes>
        <Route
            path="/home"
           element={<Landing />} 
           /> 
          <Route
           path="/police"
           element={<Home />}
           /> 
        <Route
             path="/"
          element={authUser ? <AmbulanceDashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/signup"
          element={!authUser ? <Signup /> : <Navigate to="/" />}
        />
        <Route
          path="/login"
          element={!authUser ? <Login /> : <Navigate to="/" />}
        />
      </Routes>
     
    </>
  );
}

export default App;
