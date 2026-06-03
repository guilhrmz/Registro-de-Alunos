import express from 'express'
import "dotenv/config";
import { PrismaClient } from '@prisma/client';
import cors from 'cors';

const prisma = new PrismaClient()
const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const PORT = 3000;

app.get('/alunos', async (req, res) => {
    const users = await prisma.User.findMany()
    res.status(200).json(users);
})

app.post('/alunos', async (req, res) => {
    await prisma.User.create({
        data: {
            email: req.body.email,
            name: req.body.name,
            curso: req.body.curso,
            ra: req.body.ra ? Number(req.body.ra) : undefined,
            status: req.body.status ? Number(req.body.status) : undefined
        }
    })
    res.sendStatus(201);
})

app.delete('/alunos', async (req, res) => {
    await prisma.User.delete({
        where: {
            id: req.body.id
        },
    })
    res.sendStatus(200);
})
app.put('/alunos', async (req, res) => {
    await prisma.User.update({
        where: {
            id: req.body.id
        },
        data: {
            email: req.body.email,
            name: req.body.name,
            curso: req.body.curso,
            ra: req.body.ra ? Number(req.body.ra) : undefined,
            status: req.body.status ? Number(req.body.status) : undefined
        }
    })
    res.sendStatus(201);
})

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
