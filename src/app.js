const express = require('express');
const logger = require('./middlewares/logger');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Temel middleware'ler
app.use(express.json());
app.use(logger);

// Sağlık kontrolü
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'TaskFlow API çalışıyor.',
    endpoints: '/tasks'
  });
});

// Görev yönetimi rotaları
app.use('/tasks', taskRoutes);

// Tanımsız rotalar için 404 yanıtı
app.use((req, res) => {
  res.status(404).json({
    error: 'İstenen endpoint bulunamadı.'
  });
});

module.exports = app;
