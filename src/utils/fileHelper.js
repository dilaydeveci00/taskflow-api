const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', '..', 'data');
const tasksFilePath = path.join(dataDir, 'tasks.json');

// Görevleri data/tasks.json dosyasından okur
const readTasks = () => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(tasksFilePath)) {
    fs.writeFileSync(tasksFilePath, JSON.stringify([], null, 2), 'utf-8');
    return [];
  }

  const fileContent = fs.readFileSync(tasksFilePath, 'utf-8').trim();
  return fileContent ? JSON.parse(fileContent) : [];
};

// Görev listesini data/tasks.json dosyasına yazar
const writeTasks = (tasks) => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2), 'utf-8');
};

module.exports = {
  readTasks,
  writeTasks
};
