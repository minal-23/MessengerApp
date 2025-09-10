import jwt from "jsonwebtoken";
import User from "../model/UserModel.js";
import { compare } from "bcrypt";
//like service is pringboot
const maxAge = 3 * 60 * 60 * 24 * 1000; // 3 days in ms

const createToken = (email, userId) => {
  return jwt.sign({ email, userId }, process.env.JWT_KEY, {
    expiresIn: maxAge, // ⚠️ note: jwt expects seconds, not ms
  });
};

export const signup = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send("email & pwd missing");
    }

    const newUser = await User.create({ email, password }); // password hashing happens in schema

    // Send JWT cookie
    res.cookie("jwt", createToken(email, newUser.id), {
      maxAge,
      secure: true,
      sameSite: "None", // needs quotes
    });

    return res.status(200).json({
      user: {
        id: newUser.id,
        email: newUser.email,
        profileSetup: newUser.profileSetup,
      },
    });
  } catch (error) {
    console.log({ error }); // logs error as object with key
    return res.status(500).send("ISE");
  }
};


export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send("email & pwd missing");
    }

    const searchUser = await User.findOne({ email }); //searching the database
    if(!searchUser)return res.status(404).send("User not found")
     const auth = await compare(password, searchUser.password); //password is sent by user and searchUser.password is 
    //the one stored in DB which returned with find function
    // Send JWT cookie
    if(!auth){
      return res.status(404).send("password wrong");
    }
    res.cookie("jwt", createToken(email, searchUser.id), {
      maxAge,
      secure: true,
      sameSite: "None", // needs quotes
    });

    return res.status(200).json({
      user: {
        id: searchUser.id,
        email: searchUser.email,
        profileSetup: searchUser.profileSetup,
        firstName: searchUser.firstName,
        lastName: searchUser.lastName,
        image: searchUser.image,
        color: searchUser.color,
      },
    });
  } catch (error) {
    console.log({ error }); // logs error as object with key
    return res.status(500).send("ISE");
  }
};