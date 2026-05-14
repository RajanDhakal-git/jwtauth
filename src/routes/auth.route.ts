import {Router} from "express"

import { loginController, logoutController, refreshTokenController, registerController } from "../controllers/auth.controller"
const authRoute = Router()

authRoute.route("/login").post(registerController)
authRoute.route("/register").post(loginController)
authRoute.route("/refresh-token").post(refreshTokenController)
authRoute.route("/logout").post(logoutController)

export default authRoute