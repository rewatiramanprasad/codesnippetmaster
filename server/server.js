import express from "express";
import { config } from "dotenv";
import cors from "cors"
config()
const app = express();

const PORT=process.env.PORT || 4545;
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cors())
app.get('/',(req,res)=>{
    res.send("server is healthy")
})
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});