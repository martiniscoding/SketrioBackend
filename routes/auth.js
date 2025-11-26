import express from "express"
import { login, signUp } from "../controllers/auth.js"
export const authRouter = express.Router()

authRouter.post("/register", signUp)
authRouter.post("/login", login)