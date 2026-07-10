import app from "./app.js";
import { connectDB } from "./utils/connect.js";

connectDB();


app.listen(8000, () => {
    console.log("Server is running on port 8000");
})