
import express from "express";
import db from "../database/configbd.js";

const router = express.Router();

router.get("/", async (req, res) => {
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
            "SELECT * FROM categorias WHERE id_categorias = ?",
            [req.params.id]
        );

        if (resultado.length === 0) {
            return res.status(404).json({ mensagem: "Categoria não encontrada!" });
        }

        res.json(resultado);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const { nome } = req.body;

        if (!nome) {
            return res.status(400).json({ mensagem: "Informe o nome da categoria!" });
        }

        const [resultado] = await db.query(
            "INSERT INTO categorias (nome) VALUES (?)",
            [nome]
        );

        res.status(201).json({
            mensagem: "Categoria cadastrada!",
            id: resultado.insertId
        });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { nome } = req.body;

        if (!nome) {
            return res.status(400).json({ mensagem: "Informe o nome da categoria!" });
        }

        const [resultado] = await db.query(
            "UPDATE categorias SET nome = ? WHERE id_categorias = ?",
            [nome, req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: "Categoria não encontrada!" });
        }

        res.json({ mensagem: "Categoria atualizada!" });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const [resultado] = await db.query(
            "DELETE FROM categorias WHERE id_categorias = ?",
            [req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: "Categoria não encontrada!" });
        }

        res.json({ mensagem: "Categoria excluída!" });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

export default router;
