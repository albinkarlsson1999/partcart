import {Router} from "express";
import db from '../db.js'

const router = Router();

router.get('/', (req, res) => {
    const projects = db.prepare('SELECT * FROM projects ORDER BY title').all();
    res.json(projects);
})

router.post('/', (req, res) => {
    const { title, description } = req.body ?? {};

    if (!title) {
        return res.status(400).json({"error": 'Title is required'});
    }

    try {
        db.prepare('INSERT INTO projects (title, description) VALUES (?, ?)').run(title, description ?? null);
    } catch (err) {
        if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({ error: 'A project with that title already exists' });
        }
        throw err;
    }

    const result = db.prepare('SELECT * FROM projects WHERE title = ? ').get(title);

    res.status(201).json(result);
})

export default router;