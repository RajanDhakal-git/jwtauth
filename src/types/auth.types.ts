export interface JwtPayload {
    id: string;
    email: string;
    role: string;
}

export interface LoginResponse {
    payload: JwtPayload;
    accessToken: string;
    refreshToken: string;
}