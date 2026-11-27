import express from 'express';
import db from '../database/configbd.js';

const router = express.Router();
router.get('/', async (req, res) => {
    try {
        const [resultado] = await db.query(
            'SELECT * FROM produtos'
        );

        res.json(resultado);

    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});
router.get('/busca_id/:id', async (req, res) => {
    try {
        const [resultado] = await db.query(
            'SELECT * FROM produtos WHERE id_produtos = ?',
            [req.params.id]
        );

        res.json(resultado);

    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});
router.post('/cadastrar', async (req, res) => {
    try {
        const { nome, descricao, preco, estoque } = req.body;

        const [resultado] = await db.query(
            'INSERT INTO produtos (nome, descricao, preco, estoque) VALUES (?, ?, ?, ?)',[nome, descricao, preco, estoque]
        );
        res.json({
            mensagem: 'Produto cadastrado 👍',
            id: resultado.insertId
        });

    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});
router.put('/atualizar/:id', async (req, res) => {
    try {
        const { nome, descricao, preco, estoque } = req.body;

        const [resultado] = await db.query(
            'UPDATE produtos SET nome = ?, descricao = ?, preco = ?, estoque = ? WHERE id_produtos = ?',[nome, descricao, preco, estoque, req.params.id]
        );

        res.json({
            mensagem: 'Produto atualizado 👌'
        });

    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

export default router;
