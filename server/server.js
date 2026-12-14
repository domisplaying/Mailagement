const express = require('express');
const path = require('path');
const http = require('http');
const cors = require('cors');

const api = require('./routes/api');

const app = express();

app.use(cors());
app.use(express.json());

// Serve built Angular static bundle
const distDir = path.join(__dirname, '../dist/mailagement');
app.use(express.static(distDir));

// API routes
app.use('/api', api);

// SPA fallback to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

const port = process.env.PORT || '3000';
app.set('port', port);

const server = http.createServer(app);
server.listen(port, '0.0.0.0', () => {
  console.log(`Mailagement running on http://0.0.0.0:${port}`);
});
