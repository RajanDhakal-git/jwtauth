import { Schema, model, HydratedDocument } from 'mongoose';
import bcrypt from "bcryptjs"

export interface IUser {
    name: string;
    email: string;
    password: string;
    role: 'customer' | 'admin';
    avatar?: string;
    isVerified: boolean;
    sessions: Session[]
}

export interface Session {
    refreshToken: string,
    ip: string,
    device: string,
    whenLogin:Date
}




export type UserDocument = HydratedDocument<IUser >;

const sessionSchema = new Schema({
    refreshToken: String,
    ip: String,
    device: String,
    whenLogin:Date
}, {_id: false})


const userSchema = new Schema<IUser>(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true, lowercase: true },
        password: { type: String, required: true, select: false }, // Don't return password by default
        role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
        sessions: [sessionSchema]
    },
    { timestamps: true }
);

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password, 10)
})


const User = model<IUser>('User', userSchema);

export default User;