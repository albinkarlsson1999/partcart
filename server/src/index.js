import express from 'express';
import db from './db.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({"ok":true});
})

app.listen(port, (error) => {
    if (error) throw error;
    console.log(`Server started on port ${port}`);
})