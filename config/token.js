import {jwt} from "jsonwebtoken"
const getToken = async(UserId)=>{
    try{
        const token = await jwt.sign({userId},process.env.JWT_SEC, {expiresIn:"10d"})
        return token
    }catch(error){
        console.log(error)
    }
}

export default getToken