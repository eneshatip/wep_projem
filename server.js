const express = require('express');
const path = require('path');
const ornekVerileriYukle = require('./db/seed');
const mekanlarRouter = require('./routes/mekanlar');

const app = express();
const PORT = 3000;

ornekVerileriYukle();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'), { index: false }));

app.use('/api/mekanlar', mekanlarRouter);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'ana-sayfa.html'));
});

app.listen(PORT, () => {
  console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});
