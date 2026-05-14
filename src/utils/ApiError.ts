class ApiError extends Error {
    statusCode: number;
    success: boolean;
    errors: any[];

    constructor(
        statusCode: number,
        message: string,
        errors: any[] = []
    ) {
        super(message);

        this.statusCode = statusCode;
        this.success = false;
        this.errors = errors;

        Error.captureStackTrace(
            this,
            this.constructor
        );
    }
}


class BadRequestError extends ApiError {
    constructor(message = "Bad Request") {
        super(400, message);
    }
}

class UnauthorizedError extends ApiError {
    constructor(message = "Unauthorized") {
        super(401, message);
    }
}

class ForbiddenError extends ApiError {
    constructor(message = "Forbidden") {
        super(403, message);
    }
}

class NotFoundError extends ApiError {
    constructor(message = "Resource Not Found") {
        super(404, message);
    }
}

export { ApiError, BadRequestError, UnauthorizedError, NotFoundError, ForbiddenError };