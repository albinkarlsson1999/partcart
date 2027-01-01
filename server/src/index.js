import express from 'express';
import partsRouter from './routes/parts.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({"ok":true});
})

app.use('/api/parts', partsRouter);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status ?? 500).json({ error: 'Something went wrong' });
});

app.listen(port, (error) => {
    if (error) throw error;
    console.log(`Server started on port ${port}`);
})