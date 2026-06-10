import express from "express"
// import { prisma } from "./utils/prisma.js"
import { prisma } from "../lib/prisma.ts"

const app = express()
const PORT = 3000
app.get("/", async (req, res) =>{

    const user = await prisma.user.findMany()
    res.json(user)
})
app.post("/create", async (req, res) => {
    const { createdAt: date.now(), email, name, role, posts } = req.body
    const user = await prisma.user.create({
        data: {
            createdAt,
            email,
            name,
            role,
            posts
        }
    })
    res.status(201).json(user)
})

app.put("/update/:id", async (req, res) => {
    res.status(501).json({
        message: "Atualização de usuário ainda não implementada",
        id: req.params.id
    })
})

app.delete("/delete/:id", async (req, res) => {
    res.status(501).json({
        message: "Exclusão de usuário ainda não implementada",
        id: req.params.id
    })
})

app.listen(PORT, () => {
  console.log("servidor rodando"); // Isso é uma mensagem de log, NÃO um endereço
});