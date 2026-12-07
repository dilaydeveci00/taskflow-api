const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '..', '..', 'logs');
const logFilePath = path.join(logsDir, 'requests.log');

// logs klasörü yoksa oluştur
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Gelen her isteği (zaman damgası, metot, endpoint) konsola ve log dosyasına kaydeder
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] ${req.method} ${req.originalUrl}`;

  console.log(logEntry);

  fs.appendFile(logFilePath, `${logEntry}\n`, (err) => {
    if (err) {
      console.error('Log dosyasına yazılırken hata oluştu:', err.message);
    }
  });

  next();
};

module.exports = logger;
