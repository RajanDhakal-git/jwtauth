import { asyncHandler } from "../utils/asyncHandler";

export const userService = {
    getUserInfo: asyncHandler(async(req,res) => {
        res.send("protected route")
    })
}