import React, { useRef, useState } from "react";
import Card from "../components/Card"
import image1 from "../assets/image.jpg"
import image2 from "../assets/image2.webp"
import image3 from "../assets/icon.webp"
import image4 from "../assets/image4.jpg"
import image5 from "../assets/image5.jpg"


import { RiImageAddLine } from "react-icons/ri";
import { useContext } from "react";
import { userDataContext } from "../context/UserContext.jsx";
function Customize(){

    const {
    serverUrl, userData , setUserdata , frontendImage, setfrontendImage ,
    backendImage , setbackendImage,
 selectedImage, setselectedImage
    } = useContext(userDataContext)

    const inputImage= useRef()
    const handleImage =(e)=>{
        const file=e.target.files[0]
        setbackendImage(file)
        setfrontendImage(URL.createObjectURL(file))
    }
    return(
        <div className="w-full h-[100vh] bg-gradient-to-t from-black to-[#030353] flex justify-center items-center flex-col p-[20px] ">
            <h1 className="text-white text-[30px] text-center  mb-[40px]">Select your <span 
            className="text-blue-200">Assistant image</span></h1>
            <div className="w-full max-w-[900px] flex justify-center item-center flex-wrap gap-[15px]">
            <Card image={image1}/>
            <Card image={image2}/>
            <Card image={image3}/>
            <Card image={image4}/>
            <Card image={image5}/>
 <div className={`w-[70px] h-[170px] lg:w-[150px] h-[250px] bg-[#030326] border-2 border-[#0000ff66] rounded-2xl overflow-hidden
    hover:shadow-blue-950 cursor-pointer hover:border-white flex item-center justify-center ${selectedImage=="input" ? "border-4 border-white shadow-blue-950 shadow-2xl":null}`}
    onClick={()=>inputImage.current.click()
    }>
        {!frontendImage &&  
        <RiImageAddLine className="text-white w-[25px] h-[25px]" />}
        {frontendImage && <img src={frontendImage} className="h-full object-cover"/>}
    </div>
    <input type="file" accept = 'image/*' ref={inputImage} hidden onChange={handleImage} / >
            </div>
            <button className="min-w-[150px] h-[60px] bg-white rounded-full text-black mt-[30px] font-semibold">
Next
</button>

        </div>
    )
}

export default Customize