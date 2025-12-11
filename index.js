import express from "express";
import gamesRoutes from "./routes/games.routes.js";

const app = express();

app.use(express.json());
app.use("/games", gamesRoutes);

app.listen(3000, () => console.log("Server running on 3000"));

export default app;