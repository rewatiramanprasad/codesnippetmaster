import express from "express";
import cors from "cors";
import snippetRoutes from "./routes/snippetRoutes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api/snippets", snippetRoutes);

app.get("/", (req, res) => {
  res.send("server is healthy");
});

export default app;