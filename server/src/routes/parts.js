import { Router } from 'express';
import db from "../db.js";

const router = Router()

router.get('/', (req, res) => {
    const parts = db.prepare('SELECT * FROM parts').all();
    res.json(parts);
})

router.post('/', (req, res) => {
    const {name, symbol, order_quantity} = req.body ?? {};
    const quantity = order_quantity ?? 1;
    if (!name) {
        return res.status(400).json({"error": "Name is required"});
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({"error": "quantity is required"});
    }

    const result = db
        .prepare('INSERT INTO parts(name, symbol, order_quantity) VALUES (?,?,?)')
        .run(name, symbol ?? null, order_quantity ?? 1);

    const part = db
        .prepare('SELECT * FROM parts WHERE id = ?;')
        .get(result.lastInsertRowid)

    return res.status(201).json(part)
})

router.get('/:id', (req, res) => {
    const id = req.params.id;
    const part = db.prepare('SELECT * FROM parts WHERE id = ?').get(id);
    if (!part) {
        return res.status(404).json({"error":"Part not found"});
    }
    res.json(part);
})

router.patch('/:id', (req, res) => {
    const id = req.params.id;
    const {checked} = req.body ?? {};

    if (typeof checked !== "boolean") {
        return res.status(400).json({"error": "checked is invalid value"});
    }

    const result = db
        .prepare('UPDATE parts SET checked = ? WHERE id = ?;')
        .run(checked ? 1 : 0, id);

    if (result.changes === 0) {
        return res.status(404).json({"error": "Part not found"});
    }

    const part = db.prepare('SELECT * FROM parts WHERE id = ?;').get(id);

    return res.json(part);
})

router.delete('/:id', (req, res) => {
    const id = req.params.id;

    const result = db
        .prepare("DELETE FROM parts WHERE id = ?;")
        .run(id);

    if (result.changes === 0) {
        return res.status(404).json({"error": "Part not found"});
    }

    res.status(204).end()
})

export default router;