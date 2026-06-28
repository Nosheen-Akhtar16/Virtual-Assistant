import React, { useContext } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SignUp from "./pages/SignUp";
import Signin from "./pages/Signin";
import { userDataContext } from "./context/UserContext.jsx";
import home from "./pages/Home.jsx"
import Customize from "./pages/Customize.jsx";
function App(){

  const {userData , setUserdata}= useContext(userDataContext)
  return (
   <Routes>
        <Route path='/' element={(userData?.assistantImage && userData.assistantName)? <Home/> : <Navigate to={"/Customize"}/>}/>

    <Route path='/signup' element={!userData?<SignUp/>:<Navigate to = "/"/>}/>
        <Route path='/signin' element={!userData?<Signin/>:<Navigate to = "/"/>}/>
<Route path='/customize' element={ userData?<Customize/>:<Navigate to = "signin"/> }/>
    {/* <Route path='/customize' element={userData?<Customize/>:<Navigate to="/signin"/>}/> */}
   </Routes>
  )
}

export default App