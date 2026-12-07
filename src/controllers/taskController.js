const { readTasks, writeTasks } = require('../utils/fileHelper');

// POST /tasks — Yeni görev oluşturur
const createTask = (req, res) => {
  const tasks = readTasks();
  const nextId = tasks.length > 0 ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;
  const { title, description, project, status, priority, assignee } = req.body || {};

  const newTask = {
    id: nextId,
    title: title || '',
    description: description || '',
    project: project || '',
    status: status || 'pending',
    priority: priority || 'medium',
    assignee: assignee || '',
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json({
    message: 'Görev başarıyla oluşturuldu.',
    task: newTask
  });
};

// GET /tasks — Tüm görevleri listeler
const getAllTasks = (req, res) => {
  const tasks = readTasks();

  res.status(200).json({
    count: tasks.length,
    tasks
  });
};

// GET /tasks/:id — Belirli bir görevin detayını getirir
const getTaskById = (req, res) => {
  const taskId = Number(req.params.id);
  const task = readTasks().find((item) => item.id === taskId);

  if (!task) {
    return res.status(404).json({
      error: `ID değeri ${req.params.id} olan görev bulunamadı.`
    });
  }

  res.status(200).json(task);
};

// PUT /tasks/:id — Mevcut görevi günceller
const updateTask = (req, res) => {
  const taskId = Number(req.params.id);
  const tasks = readTasks();
  const taskIndex = tasks.findIndex((item) => item.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      error: `ID değeri ${req.params.id} olan görev bulunamadı.`
    });
  }

  const existingTask = tasks[taskIndex];
  const { title, description, project, status, priority, assignee } = req.body || {};

  const updatedTask = {
    ...existingTask,
    title: title !== undefined ? title : existingTask.title,
    description: description !== undefined ? description : existingTask.description,
    project: project !== undefined ? project : existingTask.project,
    status: status !== undefined ? status : existingTask.status,
    priority: priority !== undefined ? priority : existingTask.priority,
    assignee: assignee !== undefined ? assignee : existingTask.assignee
  };

  tasks[taskIndex] = updatedTask;
  writeTasks(tasks);

  res.status(200).json({
    message: 'Görev başarıyla güncellendi.',
    task: updatedTask
  });
};

// DELETE /tasks/:id — Görevi sistemden siler
const deleteTask = (req, res) => {
  const taskId = Number(req.params.id);
  const tasks = readTasks();
  const taskIndex = tasks.findIndex((item) => item.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      error: `ID değeri ${req.params.id} olan görev bulunamadı.`
    });
  }

  const [deletedTask] = tasks.splice(taskIndex, 1);
  writeTasks(tasks);

  res.status(200).json({
    message: 'Görev başarıyla silindi.',
    deletedTask
  });
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
};
