import express, {Request, Response} from "express"
import dotenv from "dotenv"
import cors from "cors"
import { Pool } from "pg"

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const port = process.env.PORT || 8080

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
})

app.get("/health", async(req: Request, res: Response) => {
    try {
        const dbRes = await pool.query("SELECT NOW()")
        res.json({
            status: "Server TS is running",
            db_time: dbRes.rows[0].now
        })
    } catch (err) {
        res.status(500).json({
            error : "DB Connection Failed", 
        })
        console.log(err)
    }
})


app.listen(port, ()=>{
    console.log(`TS Server ready at http://localhost:${port}`)
})
