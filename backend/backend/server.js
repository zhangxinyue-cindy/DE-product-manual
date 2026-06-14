const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { v4: uuidv4 } = require('uuid');

function getLocalIP() {
  for (const ifaces of Object.values(os.networkInterfaces())) {
    for (const iface of ifaces || []) {
      if (iface.family === 'IPv4' && !iface.internal) return iface.address;
    }
  }
  return null;
}

const app = express();
const PORT = process.env.PORT || 3456;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'dino-admin-2026';
const PUBLIC_DIR = path.join(__dirname, 'public');
const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? path.join('/tmp', 'dino-manual-data') : path.join(__dirname, 'data');
const UPLOADS_DIR = IS_VERCEL ? path.join('/tmp', 'dino-manual-uploads') : path.join(__dirname, 'uploads');
const DATA_FILE = path.join(DATA_DIR, 'feedback.json');
const MANUAL_FILE = path.join(PUBLIC_DIR, 'index.html');

[DATA_DIR, UPLOADS_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

function readFeedback() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function writeFeedback(list) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2));
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    cb(null, `${Date.now()}-${uuidv4().slice(0, 8)}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024, files: 5 },
  fileFilter: (_req, file, cb) => {
    const ok = /^image\/(jpeg|jpg|png|gif|webp|heic|heif)$/i.test(file.mimetype);
    cb(ok ? null : new Error('仅支持图片格式'), ok);
  }
});

function requireAdmin(req, res, next) {
  const token = req.headers['x-admin-token'] || req.query.token;
  if (token === ADMIN_PASSWORD) return next();
  res.status(401).json({ error: '未授权，请检查管理密码' });
}

app.use(express.json({ limit: '1mb' }));

app.use('/api', (req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Admin-Token');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

const MANUAL_FILE_LEGACY = path.join(__dirname, 'source', 'manual.html');

app.get('/health', (_req, res) => res.json({ ok: true }));

app.get('/', (_req, res) => res.redirect('/manual'));
app.get('/manual', (_req, res) => {
  if (fs.existsSync(MANUAL_FILE)) return res.sendFile(MANUAL_FILE);
  if (fs.existsSync(MANUAL_FILE_LEGACY)) return res.sendFile(MANUAL_FILE_LEGACY);
  res.status(404).send(
    '产品手册未找到。请确认 backend/public/ 已上传，或使用 GitHub Pages 地址访问前端。'
  );
});

app.use('/uploads', express.static(UPLOADS_DIR));
app.use(express.static(PUBLIC_DIR));

app.post('/api/feedback', upload.array('images', 5), (req, res) => {
  const { name = '', section = '', text = '' } = req.body;
  if (!text.trim()) {
    return res.status(400).json({ error: '请填写建议内容' });
  }

  const entry = {
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    name: name.trim().slice(0, 100),
    section: section.trim().slice(0, 200),
    text: text.trim().slice(0, 5000),
    images: (req.files || []).map(f => `/uploads/${f.filename}`),
    userAgent: (req.headers['user-agent'] || '').slice(0, 300)
  };

  const list = readFeedback();
  list.unshift(entry);
  writeFeedback(list);

  res.json({ ok: true, id: entry.id });
});

app.get('/api/admin/feedback', requireAdmin, (_req, res) => {
  res.json(readFeedback());
});

app.get('/api/admin/stats', requireAdmin, (_req, res) => {
  const list = readFeedback();
  const withImages = list.filter(f => f.images && f.images.length > 0).length;
  const sections = {};
  list.forEach(f => {
    const s = f.section || '未指定';
    sections[s] = (sections[s] || 0) + 1;
  });
  res.json({
    total: list.length,
    withImages,
    sections,
    latest: list[0]?.createdAt || null
  });
});

app.delete('/api/admin/feedback/:id', requireAdmin, (req, res) => {
  const list = readFeedback();
  const idx = list.findIndex(f => f.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: '未找到' });

  const [removed] = list.splice(idx, 1);
  (removed.images || []).forEach(img => {
    const fp = path.join(UPLOADS_DIR, path.basename(img));
    if (fs.existsSync(fp)) fs.unlinkSync(fp);
  });
  writeFeedback(list);
  res.json({ ok: true });
});

app.use((err, _req, res, _next) => {
  res.status(400).json({ error: err.message || '请求失败' });
});

module.exports = app;

if (!IS_VERCEL) {
  app.listen(PORT, '0.0.0.0', () => {
    const lan = getLocalIP();
    console.log('\n  Dino English 产品手册服务已启动');
    console.log(`  本机访问: http://localhost:${PORT}/manual`);
    if (lan) console.log(`  局域网分享: http://${lan}:${PORT}/manual  (同一 WiFi 可用)`);
    console.log(`  管理后台: http://localhost:${PORT}/admin.html`);
    console.log(`  管理密码: ${ADMIN_PASSWORD}`);
    console.log('  公网分享: npm run share  或  npm run deploy\n');
  });
}
