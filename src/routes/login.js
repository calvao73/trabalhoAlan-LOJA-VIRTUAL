
import express from 'express';
import db from '../database/configbd.js';
import bcrypt from 'bcryptjs';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({ mensagem: "Preencha todos os campos" });
        }

        const [resultado] = await db.query(
            "SELECT * FROM usuarios WHERE email = ?", [email]
        );

        if (resultado.length === 0) {
            return res.status(401).json({ mensagem: "Email ou senha incorretos" });
        }

        const usuario = resultado[0];

        const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

        if (!senhaCorreta) {
            return res.status(401).json({ mensagem: "Email ou senha incorretos" });
        }

        res.json({
            mensagem: "Login realizado com sucesso 👍",
            id: usuario.id_usuarios,
            nome: usuario.nome,
            email: usuario.email
        });

    } catch (err) {
        res.status(500).json({ mensagem: "Erro interno do servidor" });
    }
});

export default router;
