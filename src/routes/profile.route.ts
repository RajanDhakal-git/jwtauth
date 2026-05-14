import {Router} from "express"
import { verifyUser } from "../middleware/verifyUser.middleware"
import { userService } from "../services/user.service"
const profileRoute = Router()

profileRoute.route("/").get(verifyUser,userService.getUserInfo)

export default profileRoute