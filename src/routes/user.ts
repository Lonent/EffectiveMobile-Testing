import { Router } from "express";
import { db } from "../db/knex";
import { authenticate, AuthRequest } from "../middlewares/auth";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/register", async (req, res) => {
    const {name, birth, email} = req.body;
    const [id] = await db("users").insert({name, birth, email});
    res.status(201).json(id);
});

router.post('/login', async (req, res) => {
    const {email} = req.body;
    const user = await db("users").where({email}).first();

    if (!user) return res.status(404).json({message: "User not found"});

    if (!Boolean(user.status)) return res.status(423).json({message: "User is blocked"});

    const token = jwt.sign(
        {id: user.id, isAdmin: user.isAdmin, status: user.status},
        process.env.JWT_SECRET,
        {expiresIn: "1h"}
    );

    res.json({token});
})

router.get("/:id", authenticate, async (req: AuthRequest, res) => {
    const id = Number(req.params.id);

    if (!req.user.isAdmin && req.user.id !== id) {
        return res.status(403).json({message: "Forbidden"});
    }

    const user = await db("users").where({id}).first();

    if (!user) {
        return res.status(404).json({message: "User not found"});
    }

    res.status(200).json(user);
})

router.get("/", authenticate, async (req: AuthRequest, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({message: "Forbidden"});
    }

    const users = await db("users");
    res.status(200).json(users);
})

router.get("/block/:id", authenticate, async (req: AuthRequest, res) => {
    const id = Number(req.params.id);

    if (!req.user.isAdmin && req.user.id !== id) {
        return res.status(403).json({message: "Forbidden"});
    }

    const user = await db("users").where({id}).first();

    if (!user) {
        return res.status(404).json({message: "User not found"});
    }

    await db('users').where({id}).update({status: 0});
    res.status(200).json({message: `User ${user.id} is blocked`});
})



export default router;