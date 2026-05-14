import { } from "express"
import { asyncHandler } from "../utils/asyncHandler"
import { authService } from "../services/auth.service"
import { NotFoundError, UnauthorizedError } from "../utils/ApiError"
import ApiResponse from "../utils/ApiRes"
import { authRepository } from "../repository/auth.repository"


const cookieOptions = {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
} as const


export const registerController = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body
    const response = await authService.registerService({ name, email, password })
    console.log(response)
    return new ApiResponse(200, "user created").send(res)
}
)
export const loginController = asyncHandler(async (req, res) => {
    const { email, password } = req.body
    const device = req.headers["user-agent"] || "unknown"
    const ip = "unknown"
    const response = await authService.loginService({ email, password })

    await authRepository.pushSession(response.refreshToken, ip, device, email)

    res.cookie("refresh_token", response.refreshToken, cookieOptions)


    return new ApiResponse(200,
        "login Success",
        { accessToken: response.accessToken }
    ).send(res)

})

export const refreshTokenController = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.refresh_token
    const accessToken = req.headers.authorization?.startsWith("Bearer ")
        ? req.headers.authorization.split(" ")[1]
        : null;

    if (!accessToken || !refreshToken) {
        throw new UnauthorizedError("Unauthorized: Missing tokens");
    }
    const id = req.user?.id
    console.log(id)

    const token = await authService.rotateRefreshToken(refreshToken, id , req.user)
    res.cookie("refresh_token", token, cookieOptions)
    return new ApiResponse(200, "TOken refreshed success",{token}).send(res)
})

export const logoutController = asyncHandler(async (req, res) => {
        const refershToken = req.cookies?.refresh_token;
        if(!refershToken) throw new NotFoundError("token Not found")
        await authRepository.deleteSession(refershToken)
        res.clearCookie("refresh_token")
        return new ApiResponse(200 , "Logout Success").send(res)
})