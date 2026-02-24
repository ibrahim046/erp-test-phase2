import express from "express";
import { createPurchaseLine, getPurchaseLines } from "../services/purchase.service.js";

const router = express.Router();

router.post("/", (req, res) => {
    try {
        const line = createPurchaseLine(req.body);
        res.status(201).json(line);
    } catch (e) {
        res.status(e.status || 400).json({ message: e.message });
    }
});

router.get("/", (req, res) => {
    res.status(200).json({ items: getPurchaseLines() });
});

export default router;
