import express from "express";
import dotenv from "dotenv";
import connectDB from "./Database/database.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 4000;

// app.get('/', (req, res) => {
//   res.send('Server is Working');
// })

import userRoutes from './routes/userRoutes.js'
 
app.use("/api/user",userRoutes)
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
connectDB();
});


