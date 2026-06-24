import mongoose from "mongoose"

const userschema = new mongoose.Schema({
    name:{
        type:string,
        required:true

    },
    email:{
        type : string,
        required: true,
        unique: true
    },
    password:{
        type: string,
        required: true
    },
    assistantName:{
        type: string
    },
    assistantImage:{
        type : string
    },
    history: [{
      type: string  
    }]
},{timestamps:true})


const User = mongoose.model("User", userschema)
export default User





