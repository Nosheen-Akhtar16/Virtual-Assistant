import React, { createContext, useEffect, useState } from "react";
import axios from "axios"
export const userDataContext = createContext()
function UserContext({children}){
    const serverUrl="http://localhost:8000"
    const [userData , setUserdata] = useState(null)
    const [frontendImage, setfrontendImage]= useState(null)
        const [backendImage , setbackendImage]=useState(null)
      const [selectedImage, setselectedImage]=useState(null)  
    const handleCurrentUser = async ()=>{
        try {
            const result = await axios.get(`${serverUrl}/api/user/current`, {withCredentials:true})
            setUserdata(result.data)
            console.log(result.data)
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(()=>{
        handleCurrentUser()
    },[])
    const value={
    serverUrl, userData , setUserdata , backendImage , setbackendImage, 
     frontendImage, setfrontendImage , selectedImage, setselectedImage
    }
    return(
        <div>
            <userDataContext.Provider value = {value}>
                {children}

            </userDataContext.Provider>
        </div>
    )
}
export default UserContext