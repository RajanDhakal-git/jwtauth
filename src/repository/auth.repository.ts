import User, { Session } from "../models/user.model"
import { RegisterBody } from "../services/auth.service"
import { NotFoundError } from "../utils/ApiError"


export const authRepository = {

    findUserByEmail: async function (email: string) {
        return await User.findOne({ email }).select("+password")
    },

    createUser: async function (data: RegisterBody) {
        const { email, name, password } = data
        return await User.create({ email, password, name })
    },



    rotateRefreshToken: async function (oldToken: string, newToken: string) {

        const userSession = await User.findOne({ "sessions.refreshToken": oldToken })
        if (!userSession) throw new NotFoundError("Session not found")

        const session = userSession.sessions.find((session) => session.refreshToken === oldToken)
        if (!session) throw new NotFoundError("Session not Found")
        session.refreshToken = newToken

        await userSession.save({ validateBeforeSave: false })

        return session.refreshToken
    },

    pushSession: async function (refreshToken: string, ip: string, device: string, email: string) {
        const user = await this.findUserByEmail(email)
        user?.sessions.push({ refreshToken, device, ip, whenLogin: new Date() })
        user?.save({ validateBeforeSave: false })
    },
    
    deleteSession: async function (token: string) {
        const currentSession = await User.findOne({ "sessions.refreshToken": token })
        if (!currentSession) throw new NotFoundError("Session not Found")
        currentSession.sessions = currentSession.sessions.filter((session) => session.refreshToken !== token)
        currentSession.save({ validateBeforeSave: false })
    }

}