import express from "express";
import produtos from "./routes/produtos.js";
import login from "./routes/login.js";

const app = express();
app.use(express.json());
app.use("/produtos",produtos);
app.use("/login",login);

app.listen(3000,()=>{
    console.log("Api rodando na porta 3000!");
});