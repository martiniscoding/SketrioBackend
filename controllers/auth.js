import { User } from "../models/user.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
export const signUp = async(req,res)=>{
    try{
        const {username,email,password}=req.body
        const checkEmailExists= await User.findOne({
            email:email
        })
        if(checkEmailExists){
            return res.status(400).json({
                message:"email already exists"
            })
        }
        const checkUsernameExists= await User.findOne({
            username:username
        })
        if(checkUsernameExists){
            return res.status(400).json({
                message:"username already exists"
            })
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)
        const createUser = await User.create({
            email:email,
            username:username,
            password:hashedPassword
        })
        if(createUser){
            return res.status(200).json({
                user:createUser,
                message:"Registered Successfully"
            })
        }

    }
    catch(e){
         res.status(400).json({
            message:"Could not create account"
        })
        console.log(`error is comming from signUp ${e.message}`)
    }
}

export const login = async(req,res)=>{
    try{
        console.log('api endpoint hit')
        const {username,password}=req.body
        const checkUsernameExists= await User.findOne({
            username:username
        })
        if(!checkUsernameExists){
            return res.status(400).json({
                message:"User not registered"
            })
        }
       
        const comparePassword= await  bcrypt.compare(password,checkUsernameExists.password)
        if(!comparePassword){
            return res.status(400).json({
                message:"Incorrect Password"
            })
        }
        const token = await jwt.sign({
            id:checkUsernameExists._id,
            username:checkUsernameExists.username
        },process.env.JWT_KEY, {expiresIn:"24h"} )

        return res.cookie("token",token,{maxAge:24*60*60*1000}).status(200).json({
            message:`Welcome Back ${checkUsernameExists.username} `
        })
      
    }
    catch(e){
         res.status(400).json({
            message:"Could not create account"
        })
        console.log(`error is comming from signUp ${e.message}`)
    }
}

