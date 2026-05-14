import jwt from "jsonwebtoken";
import { asyncHandler } from "../utils/asyncHandler";
import { ApiError, UnauthorizedError } from "../utils/ApiError";

export const verifyUser = asyncHandler(async (req, res, next) => {
    const refreshToken = req.cookies.refresh_token;
    // Check for Bearer token
    const accessToken = req.headers.authorization?.startsWith("Bearer ") 
        ? req.headers.authorization.split(" ")[1] 
        : null;

    if (!accessToken || !refreshToken) {
        throw new UnauthorizedError("Unauthorized: Missing tokens");
    }

    try {
        const decoded = jwt.verify(
            accessToken, 
            process.env.JWT_SECRET as string
        );
        req.user = decoded; 
        next(); 
    } catch (error) {
        console.log(error)
        throw new ApiError(401,"")
    }
});