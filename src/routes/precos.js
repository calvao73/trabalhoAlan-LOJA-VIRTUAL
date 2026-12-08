
import express from "express";
import db from "../database/configbd.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const [resultado] = await db.query(
            "SELECT id_produtos, nome, preco FROM produtos"
        );

        res.json(resultado);

    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const [resultado] = await db.query(
            "SELECT nome, preco FROM produtos WHERE id_produtos = ?",
            [req.params.id]
        );

        if (resultado.length === 0) {
            return res.status(404).json({ mensagem: "Produto não encontrado!" });
        }

        res.json(resultado);

    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { preco } = req.body;

        if (preco === undefined || preco === null || preco === "" || isNaN(preco) || Number(preco) < 0) {
            return res.status(400).json({ mensagem: "Informe um preço válido!" });
        }

        const [resultado] = await db.query(
            "UPDATE produtos SET preco = ? WHERE id_produtos = ?",
            [preco, req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: "Produto não encontrado!" });
        }

        res.json({
            mensagem: "Preço atualizado!"
        });

    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

export default router;
