import { pool } from "../../db";
import type { ILogin, ISigup } from "./auth.interface";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken"

const signup = async(payload:ISigup)=>{
    const {name,email,password,role} = payload;

    //  optional check email;
    // const checkeamil =await pool.query(`
    //     SELECT id FROM users WHERE email =$1`,[email])

    //     if(checkeamil.rows.length > 0 ){
    //         throw new Error("Email already exists!1")
    //     };


    const hashedPassword = await bcrypt.hash(password,10)

    const result = await pool.query(`
        INSERT INTO users (name,email,password,role)
        VALUES ($1,$2,$3,$4)
        RETURNING id,name,email,role,created_at,updated_at,
        `,[name,hashedPassword,email,role || "attendee"]);

        return result.rows[0];
};

// login service;

const login = async(payload:ILogin)=>{
    const {email,password} = payload;

    const result = await pool.query(`
        SELECT * FROM users WHERE email = $1
        `,[email])

    const user = result.rows[0];

    if(!user){
        throw new Error("Invalid email or password")
    }
    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if(!isPasswordMatched){
        throw new Error("Invalid email or password")
    }

    const jwtpayload = {
        id:user.id,
        role:user.role,
        email:user.email,
        name:user.name,
    }
    const accessToken = jwt.sign(jwtpayload,
    process.env.JWT_SECRET as string,
    {expiresIn:"1d"}
)
return accessToken;

}
export const authService = {
    signup,
    login,
}