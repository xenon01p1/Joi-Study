import express from "express";
import { gameSchema } from "../schema/gameSchema.js";
import db from "../connect.js";

const gamesRouter = express.Router();

gamesRouter.get("/my-games", async (req, res) => {
    const sqlCommand = "SELECT * FROM games";

    await db.query(sqlCommand, (err, data) => {
        if (err) return res.status(500).json({ message: err.sqlMessage });

        return res
            .status(200)
            .json({ 
                message: "Retrieving data successful", 
                data
            });
    });
    
});

gamesRouter.post("/my-games", async (req, res) => {
    const { error, value } = gameSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const sqlCommand = "INSERT INTO games (name, rating) VALUES (?, ?)";
    const dataInsert = [
        value.name,
        value.rating
    ];
    
    await db.query(sqlCommand, dataInsert, (err, data) => {
        if (err) return res.status(500).json({ message: err.sqlMessage });
        return res.status(200).json({ message: "Inserting data successful!"});
    });
    
});

export default gamesRouter;