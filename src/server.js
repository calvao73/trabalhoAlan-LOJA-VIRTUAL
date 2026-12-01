import express from "express";
import categorias from "./routes/categorias.js";
import login from "./routes/login.js";
import produtos from "./routes/produtos.js";
import produtosCRUD from "./routes/produtosCRUD.js";
import usuarios from "./routes/usuarios.js";

const app = express();
app.use(express.json());
app.use("/categorias", categorias);
app.use("/login", login);
app.use("/produtos", produtosCRUD);
app.use("/produtos/precos", produtos);
app.use("/usuarios", usuarios);

app.get("/", (req, res) => {
    res.json({
        mensagem: "API rodando com sucesso!"
    });
});

app.listen(3000, () => {
    console.log("API rodando na porta 3000!");
});
