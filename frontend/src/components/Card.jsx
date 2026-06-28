import React from "react";
import { useContext } from "react";
import { userDataContext } from "../context/UserContext.jsx";

function Card({image}){
    const {
    serverUrl, userData , setUserdata , frontendImage, setfrontendImage ,
 selectedImage, setselectedImage , backendImage , setbackendImage
    } = useContext(userDataContext)
    return(
    <div className={`w-[70px] h-[140px] lg:w-[150px] h-[250px] bg-[#030326] border-2 border-[#0000ff66] rounded-2xl hover:shadow-2xl overflow-hidden
    hover:shadow-blue-950 cursor-pointer hover:border-white  ${selectedImage==image?"border-4 border-white shadow-blue-950 shadow-2xl":null}`} 
    onClick={()=>setselectedImage(image)}>
        <img src={image} className="h-full object-cover"/>
    </div>
    )
}
export default Card