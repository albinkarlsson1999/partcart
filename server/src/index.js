import express from 'express';
import db from './db.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({"ok":true});
})

app.get('/api/parts', (req, res) => {
    const parts = db.prepare('SELECT * FROM parts').all();
    res.json(parts);
})

app.post('/api/parts', (req, res) => {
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

app.get('/api/parts/:id', (req, res) => {
    const id = req.params.id;
    const part = db.prepare('SELECT * FROM parts WHERE id = ?').get(id);
    if (!part) {
        return res.status(404).json({"error":"Part not found"});
    }
    res.json(part);
})

app.patch('/api/parts/:id', (req, res) => {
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

app.delete('/api/parts/:id', (req, res) => {
    const id = req.params.id;

    const result = db
        .prepare("DELETE FROM parts WHERE id = ?;")
        .run(id);

    if (result.changes === 0) {
        return res.status(404).json({"error": "Part not found"});
    }

    res.status(204).end()
})

app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status ?? 500).json({ error: 'Something went wrong' });
});

app.listen(port, (error) => {
    if (error) throw error;
    console.log(`Server started on port ${port}`);
})