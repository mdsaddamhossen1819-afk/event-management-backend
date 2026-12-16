import bcrypt from "bcrypt";
import { pool } from "../../db";
import type { IUser } from "./user.interface";

const createUser = async (payload: IUser) => {
    const { name, email, password, role } = payload;

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert User
    const result = await pool.query(
        `INSERT INTO users (name, email, password, role)
         VALUES ($1, $2, $3, $4)
         RETURNING id, name, email, role, created_at, updated_at`,
        [name, email, hashedPassword, role || "attendee"]
    );

    return result.rows[0];
};

const getAllUser = async()=>{
    const result = await pool.query(`
        SELECT id , name,email,role,created_at,updated_at
        FROM users
        ORDER BY id desc
        `)
        return result.rows[0];
}

export const userService = {
    createUser,
    getAllUser
};



// // echo "# event-management-backend" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/mdsaddamhossen1819-afk/event-management-backend.git
// git push -u origin main