import {app} from "./app"
import { dbConnect } from "./src/config/db";






dbConnect().then(() => {
    app.listen(3000, () => {
    console.log("Server is running on port 3000");
})
}).catch((error) => {
    console.error("Database connection failed:", error);
    process.exit(1); 
});
