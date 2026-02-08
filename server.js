import express from 'express';
import { dbConnect } from './db/connectDb.js';
import userRoutes from "./routes/user.routes.js";


const app = express();
const port = 5000;

app.use(express.json());

app.use("/api", userRoutes);


app.listen(port, () =>{
    console.log("server is listening on port:", port);
    dbConnect();
});