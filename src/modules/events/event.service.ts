import { pool } from "../../db";
import type { IEvent } from "./event.interface";

const createEvent =async (payload:IEvent,organizerId:number)=>{

    
    const {title,description,category,date,location,total_seats,price}=payload;


const result = await pool.query(`
    INSERT INTO events (
    title,description,category,date,location,total_seats,available_seats,price,organizer_id)
    VALUES($1, $2, $3, $4, $5, $6, $6, $7, $8)
    RETRUNING *
    `,[title,
        description,
        category,
        date,
        location,
        total_seats,
        price,
        organizerId]);

        return result.rows[0];

};

const getAllEvents = async()=>{

    const result = await pool.query(`
        SELECT * FROM events
        ORDER BY created_at DESC
        `);
        return result;

}

const getsingleEvent = async(id:number)=>{


    const result = await pool.query(`
        SELECT * FROM events
        WHERE id =$1
        `,[id])
        return result;
}

const updateEvent =async (id:number,organizer:number,payload:IEvent)=>{

    const result = await pool.query(`
        SELECT * FROM events WHERE id=$1
        `,[id])

        return result;
}

export const eventService = {
    createEvent,
    getAllEvents,
    getsingleEvent
}