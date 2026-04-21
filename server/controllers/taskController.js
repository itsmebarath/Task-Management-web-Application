const Task = require('../models/Task');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../mock_db.json');

const getMockDB = () => JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
const saveMockDB = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

const getTasks = async (req, res) => {
    try {
        if (global.IS_MOCK_MODE) {
            const db = getMockDB();
            const tasks = db.tasks.filter(t => t.userId === req.user.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            return res.status(200).json(tasks);
        }
        const tasks = await Task.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createTask = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;
        if (global.IS_MOCK_MODE) {
            const db = getMockDB();
            const newTask = {
                _id: Date.now().toString(),
                title,
                description,
                dueDate,
                userId: req.user.id,
                status: 'Pending',
                createdAt: new Date().toISOString()
            };
            db.tasks.push(newTask);
            saveMockDB(db);
            return res.status(201).json(newTask);
        }
        const newTask = new Task({ title, description, dueDate, userId: req.user.id });
        await newTask.save();
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (global.IS_MOCK_MODE) {
            const db = getMockDB();
            const index = db.tasks.findIndex(t => t._id === id && t.userId === req.user.id);
            if (index === -1) return res.status(404).json({ message: 'Task not found' });

            const updatedTask = { ...db.tasks[index], ...req.body };
            db.tasks[index] = updatedTask;
            saveMockDB(db);
            return res.status(200).json(updatedTask);
        }

        // Only update fields provided in req.body to avoid wiping existing data
        const task = await Task.findOneAndUpdate(
            { _id: id, userId: req.user.id }, 
            { $set: req.body }, 
            { new: true }
        );
        
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        if (global.IS_MOCK_MODE) {
            const db = getMockDB();
            const initialLength = db.tasks.length;
            db.tasks = db.tasks.filter(t => !(t._id === id && t.userId === req.user.id));
            if (db.tasks.length === initialLength) return res.status(404).json({ message: 'Task not found' });
            saveMockDB(db);
            return res.status(200).json({ message: 'Task deleted successfully' });
        }

        const task = await Task.findOneAndDelete({ _id: id, userId: req.user.id });
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
