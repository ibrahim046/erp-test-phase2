import express from "express";
import { items, vendors } from "../data/phase2Data.js";

const router = express.Router();

router.get("/items", (req, res) => {
    res.status(200).json({ items });
});

router.get("/vendors", (req, res) => {
    res.status(200).json({ items: vendors });
});

export default router;
