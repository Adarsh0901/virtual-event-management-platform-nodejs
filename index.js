import server from "./app.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

// connect to database 
// I had made a mongoDb Atlas cluster to store user data but to keep it simple I have used a json file to store user data
import connectDB from "./database/db.js";

connectDB();

// start the server

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});