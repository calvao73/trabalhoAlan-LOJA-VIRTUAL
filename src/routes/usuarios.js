
import express from 'express';
import db from '../database/configbd.js';
import bcrypt from 'bcryptjs';

const router = express.Router();

router.get("/", async (req,res)=>{
    try{
        const [resultado] = await db.query(
            "SELECT id_usuarios, nome, email FROM usuarios"
        );
        res.json(resultado);
    }catch(err){
        res.status(500).json({mensagem:"Erro interno do servidor"});
    }
});

router.get("/busca_id/:id", async (req,res)=>{
    try{
        const [resultado] = await db.query(
            "SELECT id_usuarios, nome, email FROM usuarios WHERE id_usuarios = ?",[req.params.id]
        );

        if(resultado.length === 0){
            return res.status(404).json({mensagem:"Usuario não encontrado"});
        }

        res.json(resultado);
    }catch(err){
        res.status(500).json({mensagem:"Erro interno do servidor"});
    }
});

router.post("/cadastrar", async (req,res)=>{
    try{
        const {nome,email,senha} = req.body;

        if(!nome || !email || !senha){
            return res.status(400).json({mensagem:"Preencha todos os campos"});
        }

        const senhaHash = await bcrypt.hash(senha,10);

        const [resultado] = await db.query(
            "INSERT INTO usuarios (nome,email,senha) VALUES (?,?,?)",[nome,email,senhaHash]
        );

        res.status(201).json({
            mensagem:"Usuario cadastrado com sucesso",
            id:resultado.insertId
        });
    }catch(err){
        res.status(500).json({mensagem:"Erro interno do servidor"});
    }
});

router.put("/atualizar/:id", async (req,res)=>{
    try{
        const {nome,email,senha} = req.body;

        if(!nome || !email || !senha){
            return res.status(400).json({mensagem:"Preencha todos os campos"});
        }

        const senhaHash = await bcrypt.hash(senha,10);

        const [resultado] = await db.query(
            "UPDATE usuarios SET nome = ?, email = ?, senha = ? WHERE id_usuarios = ?",[nome,email,senhaHash,req.params.id]
        );

        if(resultado.affectedRows === 0){
            return res.status(404).json({mensagem:"Usuario não encontrado"});
        }

        res.json({mensagem:"Usuario atualizado com sucesso"});
    }catch(err){
        res.status(500).json({mensagem:"Erro interno do servidor"});
    }
});

router.delete("/deletar/:id", async (req,res)=>{
    try{
        const [resultado] = await db.query(
            "DELETE FROM usuarios WHERE id_usuarios = ?",[req.params.id]
        );

        if(resultado.affectedRows === 0){
            return res.status(404).json({mensagem:"Usuario não encontrado"});
        }

        res.json({mensagem:"Usuario deletado com sucesso"});
    }catch(err){
        res.status(500).json({mensagem:"Erro interno do servidor"});
    }
});

export default router;
