import { genSalt,hash } from "bcrypt";
import mongoose from "mongoose";
//color->color of the UI that the user wants basically an HEX CODE
const userSchema = new mongoose.Schema({
    email:{
        type: String,
        required: [true,'email is required'],
        unique: true
    },
    password:{
        type: String,
        required: [true,'pwd is required'],
    }
    ,
    firstName:{
        type: String,
        required: false
    },
    lastName:{
        type: String,
        required: false
    },
    image:{
        type: String,
        required: false
    },
    color:{
        type:Number,
        required: false
    },
    profileSetup:
    {
        type: Boolean,
        default: false
    }
})

userSchema.pre("save",async function(next){
    const salt=await genSalt();
    this.password=await hash(this.password,salt);
    next();//tells the server to move on to next part of the code
});

const user=mongoose.model("Users",userSchema);
export default user;