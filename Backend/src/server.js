import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/reateLimiter.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
}
));
app.use(express.json());
app.use(rateLimiter);



app.use("/api/notes",notesRoutes);

connectDB().then(() => {
  app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
})
