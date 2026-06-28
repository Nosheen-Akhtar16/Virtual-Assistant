import React, { useState } from "react";
import bg from "../assets/pic3.jpg"
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import { useNavigate } from "react-router-dom"
import { useContext } from "react";
import { userDataContext } from "../context/UserContext.jsx";
import axios from "axios"
function SignUp() {
    const [ShowPassword, setShowPassword] = useState(false)
    const {serverUrl , userData , setUserdata}= useContext(userDataContext)
    const navigate = useNavigate()
    const [loading, setLoading]=useState(false)
    const [name, setName]= useState("")
    const [email, setEmail] = useState("")
    const  [password, setPassword] = useState("")
    const [err, setErr]=useState("")
    const handleSignup= async(e)=>{
        e.preventDefault()
        setErr("")
        setLoading(true)
        try{
            let result = await axios.post(`${serverUrl}/api/auth/signup`,{
                name,email,password
            },{withCredentials:true})
            setUserdata(result.data)
            setLoading(false)
            navigate("/customize")
        }catch (error){
            console.log(error)
            setUserdata(null)
            setLoading(false)
            setErr(error.response.data.message )
        }
    }
    return(
     <div
       className="w-full h-[100vh] bg-cover flex justify-center items-center"
  style={{ backgroundImage: `url(${bg})` }}
    >
     <form className="w-[90%] h-[550px] max-w-[500px] bg-[#00000062] backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-[20px] px-[20px]"
     onSubmit={handleSignup}>

    <h1 className="text-white text-[30px] font-semibold mb-[30px]">
      Register to{" "}
      <span className="text-blue-400">Virtual Assistant</span>
    </h1>
        <input type="text" placeholder="Enter your Name" 
        className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]" 
         required onChange={(e)=>setName(e.target.value)}
        value={name} />
        <input type="email" placeholder="Email" 
        className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]"
         required onChange={(e)=>setEmail(e.target.value)}
        value={email}  />
        <div className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white rounded-full text-[18px]">
            <input type={ShowPassword?"text":"password"} placeholder="password" className="w-full h-full rounded-full outline-none bg-transparent placeholder-gray-300 px-[20px] py-[10px]" 
             required onChange={(e)=>setPassword(e.target.value)}
        value={password} />
            {!ShowPassword && 
            <IoMdEye className="absolute right-12 bottom-58 text-[white] w-[25px] h-[25px] cursor-pointer "onClick={()=>setShowPassword(true)}/>}
        {ShowPassword && 
            <IoMdEyeOff className="absolute  right-12 bottom-58  text-[white] w-[25px] h-[25px] cursor-pointer"onClick={()=>setShowPassword(false)}/>}

           

</div>
{err.length>0 && <p className="text-red-500 text-17px">
    *{err}
    </p>}
<button className="min-w-[150px] h-[60px] bg-white rounded-full text-black mt-[30px] font-semibold" disabled={loading}>
{loading?"loading...":"SignUp"}
</button>

<p className="text-[white] text-[18px] cursor-pointer" onClick={()=>navigate("/signin")}>Already have an account?   
    <span className="text-blue-400">Sign In</span> </p>

    </form>
    </div>
    )
    
}

export default SignUp