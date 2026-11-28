import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/docs', express.static(path.join(__dirname, 'docs')));
app.use(express.static(path.join(__dirname, 'showcase'), {
  index: 'index.html',
}));

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'showcase', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Roamies showcase listening on http://${HOST}:${PORT}`);
});
