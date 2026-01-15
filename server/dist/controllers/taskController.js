"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.createTask = exports.getTasks = void 0;
const Task_1 = __importDefault(require("../models/Task"));
const getTasks = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const tasks = yield Task_1.default.find({ user: req.user._id });
        res.json(tasks);
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});
exports.getTasks = getTasks;
const createTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { title, description, status } = req.body;
    if (!title) {
        res.status(400).json({ message: 'Please add a title' });
        return;
    }
    const task = yield Task_1.default.create({
        user: req.user._id,
        title,
        description,
        status,
    });
    res.status(201).json(task);
});
exports.createTask = createTask;
const updateTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const task = yield Task_1.default.findById(req.params.id);
    if (!task) {
        res.status(404).json({ message: 'Task not found' });
        return;
    }
    // Check for user
    if (!req.user) {
        res.status(401).json({ message: 'User not found' });
        return;
    }
    // Make sure the logged in user matches the task user
    if (task.user.toString() !== req.user.id) {
        res.status(401).json({ message: 'User not authorized' });
        return;
    }
    const updatedTask = yield Task_1.default.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    res.json(updatedTask);
});
exports.updateTask = updateTask;
const deleteTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const task = yield Task_1.default.findById(req.params.id);
    if (!task) {
        res.status(404).json({ message: 'Task not found' });
        return;
    }
    // Check for user
    if (!req.user) {
        res.status(401).json({ message: 'User not found' });
        return;
    }
    // Make sure the logged in user matches the task user
    if (task.user.toString() !== req.user.id) {
        res.status(401).json({ message: 'User not authorized' });
        return;
    }
    yield task.deleteOne();
    res.json({ id: req.params.id });
});
exports.deleteTask = deleteTask;
