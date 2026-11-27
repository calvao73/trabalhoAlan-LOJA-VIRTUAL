import express from "express";
import db from "../database/configdb.js";
const router = express.Router();

router.get("/categorias", async (req, res) => {
    try {
        const [resultado] = await db.query(
            "SELECT * FROM categorias"
        );
        res.json(resultado);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});
router.get("/:id", async (req, res) => {
    try {
        const [resultado] = await db.query(
            "SELECT * FROM categorias WHERE id_categoria = ?",
            [req.params.id]
        );
        res.json(resultado);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});
router.post("/", async (req, res) => {
    try {
        const { nome, descricao } = req.body;

        const [resultado] = await db.query(
            "INSERT INTO categorias (nome, descricao) VALUES (?, ?)",
            [nome, descricao]
        );
        res.json({
            mensagem: "Categoria cadastrada!",
            id: resultado.insertId
        });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});
router.put("/:id", async (req, res) => {
    try {
        const { nome, descricao } = req.body;

        const [resultado] = await db.query(
            "UPDATE categorias SET nome = ?, descricao = ? WHERE id_categoria = ?",
            [nome, descricao, req.params.id]
        );
        res.json({
            mensagem: "Categoria atualizada!"
        });

    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});
router.delete("/:id", async (req, res) => {
    try {
        const [resultado] = await db.query(
            "DELETE FROM categorias WHERE id_categoria = ?",
            [req.params.id]
        );
        res.json({
            mensagem: "Categoria excluída!"
        });

    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

export default router;