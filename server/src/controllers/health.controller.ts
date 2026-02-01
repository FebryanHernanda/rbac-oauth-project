import { Request, Response } from "express";
import pool from "../config/db";
import { sendSuccess, sendError } from "../utils/ApiResponse";

export const getHealth = async (req: Request, res: Response) => {
    try {
        const dbRes = await pool.query("SELECT NOW()");
        return sendSuccess(res, "Server is healthy", {
            db_time: dbRes.rows[0].now
        });
    } catch (error) {
        console.error("Health check failed:", error);
        return sendError(res, "Database connection failed", 500, error);
    }
};
