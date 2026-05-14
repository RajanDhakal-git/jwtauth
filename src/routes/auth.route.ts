import {Router} from "express"

import { loginController, logoutController, refreshTokenController, registerController } from "../controllers/auth.controller"
import { verifyUser } from "../middleware/verifyUser.middleware"
const authRoute = Router()

authRoute.route("/register").post(registerController)
authRoute.route("/login").post(loginController)
authRoute.route("/refresh-token").post(verifyUser ,refreshTokenController)
authRoute.route("/logout").post(logoutController)

export default authRoute