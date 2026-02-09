// test-route.js
import express from 'express';
import pkg from 'pg';
const { Client } = pkg;

const app = express();
const port = 3000;

app.get('/test-db', async (req, res) => {
    const client = new Client({ connectionString: process.env.DATABASE_URL });
    try {
        await client.connect();
        const result = await client.query('SELECT NOW()');
        await client.end();
        res.json({ success: true, now: result.rows[0] });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.listen(port, () => console.log(`Test API listening on port ${port}`));
