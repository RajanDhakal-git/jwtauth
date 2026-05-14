import { authRepository } from "../repository/auth.repository"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { NotFoundError, UnauthorizedError } from "../utils/ApiError"
import { JwtPayload, LoginResponse } from "../types/auth.types"
import { IUser } from "../models/user.model"

interface LoginBody {
    email: string,
    password: string
}

export interface RegisterBody {
    name: string,
    email: string,
    password: string
}

interface rotateRefresh {
    newAccssToken: string,
    newToken: string
}

export const authService = {

    loginService: async (userBody: LoginBody): Promise<LoginResponse> => {
        const { email, password } = userBody
        const user = await authRepository.findUserByEmail(email)
        if (!user) throw new NotFoundError("User not Found")

        const is_validPassword = await bcrypt.compare(password, user.password)
        if (!is_validPassword) throw new UnauthorizedError("Inavlid credintals")

        const payload = {
            email: user.email,
            id: user.id,
            role: user.role
        }

        const accessToken = authService.generateAccessToken(payload)
        const refreshToken = authService.generteRefreshToken(user.id)

        return { accessToken, refreshToken, payload }
    },

    registerService: async (userBody: RegisterBody): Promise<IUser> => {
        const res = await authRepository.createUser(userBody)
        return res
    },

    generateAccessToken: function (user: JwtPayload): string {
        return jwt.sign({
            id: user.id,
            role: user.role,
            email: user.email
        },
            process.env.JWT_SECRET!,
            { expiresIn: 60 * 60 }
        )
    },

    generteRefreshToken: function (id: string): string {
        return jwt.sign({ id },
            process.env.JWT_SECRET!,
            { expiresIn: 7 * 24 * 60 * 60 }
        )
    },

    rotateRefreshToken: async function (token: string, id: string, payload: JwtPayload): Promise<rotateRefresh> {
        const oldToken = token
        const newToken = this.generteRefreshToken(id)
        const newAccssToken = this.generateAccessToken(payload)
        await authRepository.rotateRefreshToken(oldToken, newToken)
        return { newAccssToken, newToken }
    }

}