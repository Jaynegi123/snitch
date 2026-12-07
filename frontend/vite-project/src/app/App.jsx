import { RouterProvider } from "react-router-dom";
import { routes } from "./app.router.jsx";
import "./App.css";
import { useAuth } from "../hook/useauth.js";
import { useSelector } from "react-redux";
import { useEffect } from "react";

function App() {
  
    const {handlegetme} = useAuth()
   const user= useSelector(state=>state.auth.user)
   console.log(user)

   useEffect(()=>{
     handlegetme()
   },[])

  return <RouterProvider router={routes} />;
}

export default App;