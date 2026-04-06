import app from "./app.js";
import { config } from "dotenv";

config();

const PORT = process.env.PORT || 4545;

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
  });
}