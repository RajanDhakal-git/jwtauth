import { Response } from "express";

class ApiResponse<T> {
    statusCode: number;
    success: boolean;
    message: string;
    data: T | null;

    constructor(
        statusCode: number,
        message: string,
        data: T | null = null
    ) {
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
        this.success = statusCode >= 200 && statusCode < 400;
    }

    send(res: Response) {
        return res.status(this.statusCode).json({
            success: this.success,
            message: this.message,
            data: this.data,
        });
    }
}

export default ApiResponse;