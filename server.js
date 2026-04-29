const express = require('express');
const fs = require('fs/promises');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const RESULTS_FILE = path.join(DATA_DIR, 'results.json');

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try { await fs.access(RESULTS_FILE); }
  catch { await fs.writeFile(RESULTS_FILE, '[]', 'utf8'); }
}

async function readResults() {
  await ensureStore();
  const raw = await fs.readFile(RESULTS_FILE, 'utf8');
  try { return JSON.parse(raw); } catch { return []; }
}

async function writeResults(results) {
  await ensureStore();
  await fs.writeFile(RESULTS_FILE, JSON.stringify(results, null, 2), 'utf8');
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, project: 'Fencing Robot Pro Platform' });
});

app.get('/api/results', async (req, res) => {
  const results = await readResults();
  res.json(results.slice(-30).reverse());
});

app.get('/api/stats', async (req, res) => {
  const results = await readResults();
  const totalSessions = results.length;
  const bestScore = results.reduce((m, r) => Math.max(m, Number(r.score) || 0), 0);
  const avgAccuracy = totalSessions
    ? Math.round(results.reduce((s, r) => s + (Number(r.accuracy) || 0), 0) / totalSessions)
    : 0;
  const totalHits = results.reduce((s, r) => s + (Number(r.success) || 0), 0);
  res.json({ totalSessions, bestScore, avgAccuracy, totalHits });
});

app.post('/api/results', async (req, res) => {
  const body = req.body || {};
  const item = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    athlete: String(body.athlete || 'Sportchi').slice(0, 40),
    level: body.level || 'medium',
    mode: body.mode || 'reaction',
    score: Number(body.score) || 0,
    success: Number(body.success) || 0,
    mistakes: Number(body.mistakes) || 0,
    accuracy: Number(body.accuracy) || 0,
    maxCombo: Number(body.maxCombo) || 0,
    duration: Number(body.duration) || 0,
    createdAt: new Date().toISOString(),
  };
  const results = await readResults();
  results.push(item);
  await writeResults(results.slice(-300));
  res.status(201).json({ ok: true, result: item });
});

app.delete('/api/results', async (req, res) => {
  await writeResults([]);
  res.json({ ok: true });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

ensureStore().then(() => {
  app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
});
