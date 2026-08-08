const express = require('express');
const axios = require('axios');
const router = express.Router();

const ANALYZER_URL = process.env.ANALYZER_URL || 'http://127.0.0.1:8000';

router.post('/review', async (req, res) => {
    try {
        const { language, code } = req.body;

        if (!language || !code) {
            return res.status(400).json({ error: 'Language and code are required' });
        }

        if (code.length > 50000) {
            return res.status(400).json({ error: 'Code exceeds maximum allowed length' });
        }

        const response = await axios.post(`${ANALYZER_URL}/api/analyze`, {
            language,
            code
        });

        res.json(response.data);
    } catch (error) {
        console.error('Error calling analyzer:', error.message);
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            res.status(500).json({ error: 'Failed to analyze code. Please ensure the analyzer service is running.' });
        }
    }
});

module.exports = router;
