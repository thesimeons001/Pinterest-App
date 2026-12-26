import express from 'express'
import { registerUser } from '../Controllers/userController.js'
const routes = express.Router()

routes.post("/register", registerUser)
export default routes