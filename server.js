const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Import all API handlers
const hentaimama = require('./api/hentaimama');
const rule34video = require('./api/rule34video');
const rule34video_alt = require('./api/rule34video_alt');
const xanimu = require('./api/xanimu');
const otakudesu = require('./api/otakudesu');
const anichin = require('./api/anichin');

// Route all API requests
app.get('/api/hentaimama.js', async (req, res) => {
    try {
        const result = await hentaimama(req, { query: req.query });
        res.json(result);
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

app.get('/api/rule34video.js', async (req, res) => {
    try {
        const scraper = new rule34video();
        let result;
        const { action, query, page } = req.query;
        
        switch(action) {
            case 'search': result = await scraper.search(query, parseInt(page) || 1, 20); break;
            case 'popular': result = await scraper.popular(parseInt(page) || 1, 20); break;
            case 'detail': result = await scraper.detail(query); break;
            default: result = await scraper.popular(1, 20);
        }
        res.json(result);
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

app.get('/api/rule34video_alt.js', async (req, res) => {
    // Similar to above
});

app.get('/api/xanimu.js', async (req, res) => {
    try {
        const { action, query, page, n } = req.query;
        const result = await xanimu.handleAction(action || 'home', query, { 
            page: parseInt(page) || 1, 
            perPage: parseInt(n) || 20 
        });
        res.json(result);
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

app.get('/api/otakudesu.js', async (req, res) => {
    try {
        const scraper = new otakudesu();
        const { action, query, page } = req.query;
        let result;
        
        switch(action) {
            case 'home': result = await scraper.home(parseInt(page) || 1); break;
            case 'search': result = await scraper.search(query, parseInt(page) || 1); break;
            case 'detail': result = await scraper.detail(query); break;
            case 'ongoing': result = await scraper.ongoing(parseInt(page) || 1); break;
            default: result = await scraper.home(1);
        }
        res.json(result);
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

app.get('/api/anichin.js', async (req, res) => {
    try {
        const scraper = new anichin();
        const { action, query, page } = req.query;
        let result;
        
        switch(action) {
            case 'home': result = await scraper.home(parseInt(page) || 1); break;
            case 'search': result = await scraper.search(query, parseInt(page) || 1); break;
            case 'detail': result = await scraper.detail(query); break;
            case 'ongoing': result = await scraper.ongoing(parseInt(page) || 1); break;
            default: result = await scraper.home(1);
        }
        res.json(result);
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 MediaHub running on http://localhost:${PORT}`);
});
